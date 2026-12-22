/* The sound player on the Listen page, the strip simulator and the channel list.
 *
 * All three carry the same controls (Play, what to hear, source, level match,
 * volume, meter) under the same ids, and this file runs them, so they can't
 * drift apart. The page owns the EQ and says what it is through eqOf().
 * Three rules shape it:
 *   - No sound until the person presses Play. The audio context is only made
 *     when they press it (or choose a file, which it must decode), and it is
 *     kept suspended whenever nothing is playing.
 *   - Never loud. Volume starts at −30 dB, level matching only ever turns a
 *     path down, and a hard ceiling holds the output at or under −1 dBFS.
 *   - Nothing leaves the page. A chosen file is decoded in the browser.
 *     Nothing is fetched, stored or sent.
 */
import { CONSOLE } from "./src/data.js?v=dd90de13";
import { bassNotes } from "./src/reference.js?v=11bf0e01";
import {
  SAMPLE_RATE, BASS_HARMONICS, nodeSpecs, CEILING_DB, ceilingCurve, pinkLoudnessDb, toneLoudnessDb,
  matchLevels, dbToGain, formatDb, HPF_HZ, HPF_Q_DB, LF_SHELF_HZ, HF_SHELF_HZ, PEAK_Q
} from "./src/listen.js?v=925c7ca6";

const $ = (id) => document.getElementById(id);
const MINUS = "−";
const PINK_RMS_DB = -20;          // test signals and files are set to this level
const MAX_FILE_BYTES = 60 * 1024 * 1024;
const RAMP = 0.012;               // seconds: fast enough to feel instant, slow enough not to click

/** The three things to compare. Flat is every band out. */
const PATHS = ["mine", "start", "flat"];
const PATH_NAME = { mine: "Your EQ", start: "The starting point", flat: "Flat" };
export const FLAT = { hpfIn: false, hf: 0, hmHz: 3000, hm: 0, lmHz: 300, lm: 0, lf: 0 };

export const notes = bassNotes(CONSOLE);
export const player = {
  path: "start",                 // "mine", "start" or "flat"
  match: true,
  source: "pink",                // "pink", "note" or "file"
  noteIndex: Math.max(0, notes.findIndex((n) => n.note === "E1")),
  file: null,                    // { name, buffer, trimDb }
  volumeDb: -30,
  playing: false
};
const state = player;

/* What the page tells the player: the EQ each path is heard with, whether
   yours differs from the starting point, and what to redraw on a change,
   and what to do when play starts or stops. */
let page = { eqOf: () => FLAT, changed: () => false, onChange() {}, onTransport() {} };
const eqOf = (path) => (path === "flat" ? FLAT : page.eqOf(path));

/* ---------- Audio graph ----------
   source → bus ─┬→ strip (your EQ) ────────→ gain ─┐
                 ├→ strip (starting point) ─→ gain ─┤
                 └──────────────────────────→ gain ─┴→ volume
   volume → ceiling (nothing past −1 dBFS) → analyser → speakers
   Every strip keeps its filters, so a control only glides their values:
   nothing is rebuilt while you listen, and a band at 0 dB passes the sound
   through untouched. */
let audio = null;

function ensureAudio() {
  if (audio) return audio;
  let ctx = null;
  for (const opts of [{ sampleRate: SAMPLE_RATE, latencyHint: "playback" }, { latencyHint: "playback" }]) {
    try { ctx = new AudioContext(opts); break; } catch (e) { ctx = null; }
  }
  if (!ctx) return null;

  const bus = ctx.createGain();
  const gains = Object.fromEntries(PATHS.map((k) => [k, ctx.createGain()]));
  const volume = ctx.createGain();
  // The ceiling stops anything above −1 dBFS. No oversampling: its smoothing
  // filters can ring a little past the curve's limit.
  const ceiling = ctx.createWaveShaper();
  ceiling.curve = ceilingCurve(CEILING_DB);
  ceiling.oversample = "none";
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 2048;

  const strips = { mine: makeStrip(ctx, bus, gains.mine), start: makeStrip(ctx, bus, gains.start) };
  bus.connect(gains.flat);
  for (const k of PATHS) { gains[k].gain.value = 0; gains[k].connect(volume); }
  volume.connect(ceiling).connect(analyser).connect(ctx.destination);
  volume.gain.value = dbToGain(state.volumeDb);

  audio = { ctx, bus, gains, strips, volume, analyser, source: null, pink: null };
  setStrips();
  const rate = ctx.sampleRate;
  $("ls-rate").textContent = rate === SAMPLE_RATE
    ? ""
    : `Your browser plays audio at ${Math.round(rate / 100) / 10} kHz, so the very top octave differs slightly from the curve on the card.`;
  return audio;
}

/** One channel strip: HPF, then LF, LM, HM and HF, as on the console. */
function makeStrip(ctx, input, output) {
  const filter = (type, hz, q) => {
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = hz; f.Q.value = q; f.gain.value = 0;
    return f;
  };
  // The HPF is a switch, so it fades between filtered and direct.
  const hpf = filter("highpass", HPF_HZ, HPF_Q_DB), wet = ctx.createGain(), dry = ctx.createGain();
  wet.gain.value = 0;
  const lf = filter("lowshelf", LF_SHELF_HZ, 1), lm = filter("peaking", 300, PEAK_Q);
  const hm = filter("peaking", 3000, PEAK_Q), hf = filter("highshelf", HF_SHELF_HZ, 1);
  input.connect(hpf).connect(wet).connect(lf);
  input.connect(dry).connect(lf);
  lf.connect(lm).connect(hm).connect(hf).connect(output);
  return (s) => {
    const t = ctx.currentTime, to = (param, v) => param.setTargetAtTime(v, t, RAMP);
    to(wet.gain, s.hpfIn ? 1 : 0); to(dry.gain, s.hpfIn ? 0 : 1);
    to(lf.gain, s.lf); to(lm.gain, s.lm); to(hm.gain, s.hm); to(hf.gain, s.hf);
    to(lm.frequency, s.lmHz); to(hm.frequency, s.hmHz);
  };
}

function setStrips() {
  if (!audio) return;
  for (const k of ["mine", "start"]) audio.strips[k](eqOf(k));
}

/** How much louder than flat each path is, for the current source. */
function loudness() {
  const db = (path) => {
    const specs = nodeSpecs(eqOf(path));
    return state.source === "note" ? toneLoudnessDb(specs, notes[state.noteIndex].hz) : pinkLoudnessDb(specs);
  };
  return { mine: db("mine"), start: db("start"), flat: 0 };
}

function setPathGains() {
  if (!audio) return;
  const g = state.match ? matchLevels(loudness()) : { mine: 0, start: 0, flat: 0 };
  for (const k of PATHS) audio.gains[k].gain.setTargetAtTime(state.path === k ? dbToGain(g[k]) : 0, audio.ctx.currentTime, RAMP);
}

/* ---------- Sources ---------- */
/** Ten seconds of pink noise (Paul Kellet's filter), looped, at −20 dBFS RMS. */
function pinkBuffer(ctx) {
  if (audio.pink) return audio.pink;
  const len = ctx.sampleRate * 10, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, sum = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.969 * b2 + w * 0.153852;    b3 = 0.8665 * b3 + w * 0.3104856;
    b4 = 0.55 * b4 + w * 0.5329522;    b5 = -0.7616 * b5 - w * 0.016898;
    d[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
    b6 = w * 0.115926;
    sum += d[i] * d[i];
  }
  const scale = dbToGain(PINK_RMS_DB) / Math.sqrt(sum / len);
  for (let i = 0; i < len; i++) d[i] *= scale;
  audio.pink = buf;
  return buf;
}

function loopBuffer(buffer, gainDb = 0) {
  const { ctx, bus } = audio;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const trim = ctx.createGain();
  trim.gain.value = dbToGain(gainDb);
  src.connect(trim).connect(bus);
  src.start();
  return { stop() { try { src.stop(); } catch (e) { /* stopped */ } trim.disconnect(); } };
}

/** A plucked bass note, struck every 1.6 seconds, scheduled a little ahead. */
function bassTone(hz) {
  const { ctx, bus } = audio;
  const real = new Float32Array(BASS_HARMONICS.length + 1);
  const imag = new Float32Array([0, ...BASS_HARMONICS]);
  const osc = ctx.createOscillator();
  osc.setPeriodicWave(ctx.createPeriodicWave(real, imag));
  osc.frequency.value = hz;
  const env = ctx.createGain();
  env.gain.value = 0;
  osc.connect(env).connect(bus);
  osc.start();
  const PERIOD = 1.6, LEVEL = dbToGain(-12);
  let next = ctx.currentTime + 0.05;
  const schedule = () => {
    while (next < ctx.currentTime + 0.5) {
      env.gain.setValueAtTime(0, next);
      env.gain.linearRampToValueAtTime(LEVEL, next + 0.006);
      env.gain.setTargetAtTime(LEVEL * 0.02, next + 0.01, 0.45);
      next += PERIOD;
    }
  };
  schedule();
  const timer = setInterval(schedule, 200);
  return {
    stop() {
      clearInterval(timer);
      env.gain.cancelScheduledValues(ctx.currentTime);
      env.gain.setTargetAtTime(0, ctx.currentTime, 0.01);
      setTimeout(() => { try { osc.stop(); } catch (e) { /* stopped */ } env.disconnect(); }, 100);
    }
  };
}

function startSource() {
  stopSource();
  if (state.source === "pink") audio.source = loopBuffer(pinkBuffer(audio.ctx));
  else if (state.source === "note") audio.source = bassTone(notes[state.noteIndex].hz);
  else if (state.file) audio.source = loopBuffer(state.file.buffer, state.file.trimDb);
}

function stopSource() {
  if (audio?.source) { audio.source.stop(); audio.source = null; }
}

/* ---------- Transport ---------- */
async function play() {
  if (state.source === "file" && !state.file) {
    announce("Choose an audio file first.");
    const box = $("ls-file").closest("details");
    if (box) box.open = true;
    $("ls-file").focus();
    return;
  }
  const a = ensureAudio();
  if (!a) { announce("Sound isn’t available in this browser."); return; }
  if (a.ctx.state !== "running") {
    try { await a.ctx.resume(); } catch (e) { announce("Sound couldn’t start. Try again."); return; }
  }
  setPathGains();
  startSource();
  state.playing = true;
  meterLoop();
  renderTransport();
}

export function stop() {
  stopSource();
  state.playing = false;
  renderTransport();
  if (audio) audio.ctx.suspend().catch(() => {});
}

/* ---------- Meter ---------- */
let hold = -Infinity, holdAt = 0, lastAria = 0;
function meterLoop() {
  if (!state.playing || !audio) { resetMeter(); return; }
  const buf = new Float32Array(audio.analyser.fftSize);
  audio.analyser.getFloatTimeDomainData(buf);
  let pk = 0;
  for (let i = 0; i < buf.length; i++) { const v = Math.abs(buf[i]); if (v > pk) pk = v; }
  const db = pk > 0 ? 20 * Math.log10(pk) : -Infinity;
  const now = performance.now();
  if (db > hold || now - holdAt > 1500) { hold = db; holdAt = now; }
  setMeter(db, hold);
  // At the ceiling: say so in words, not only in the meter's colour.
  const limiting = db >= CEILING_DB - 0.2;
  $("ls-limit").hidden = !limiting;
  if (now - lastAria > 500) {
    lastAria = now;
    const m = $("ls-meter");
    m.setAttribute("aria-valuenow", String(Math.max(-60, Math.round(isFinite(hold) ? hold : -60))));
    m.setAttribute("aria-valuetext", isFinite(hold) ? `Peak ${fmtDbfs(hold)}${limiting ? ", at the ceiling" : ""}` : "Silent");
  }
  requestAnimationFrame(meterLoop);
}

const toPos = (db) => (isFinite(db) ? Math.min(1, Math.max(0, (db + 60) / 60)) : 0);
const fmtDbfs = (db) => (isFinite(db) ? `${db < 0 ? MINUS : ""}${Math.abs(db).toFixed(1)} dBFS` : `${MINUS}∞`);

function setMeter(db, holdDb) {
  const m = $("ls-meter");
  m.style.setProperty("--level", toPos(db).toFixed(3));
  m.style.setProperty("--hold", toPos(holdDb).toFixed(3));
  m.dataset.zone = holdDb > -3 ? "hot" : holdDb > -12 ? "warm" : "safe";
  $("ls-peak").textContent = isFinite(holdDb) ? fmtDbfs(holdDb).replace(" dBFS", "") : `${MINUS}∞`;
}

function resetMeter() {
  hold = -Infinity;
  setMeter(-Infinity, -Infinity);
  $("ls-limit").hidden = true;
  const m = $("ls-meter");
  m.setAttribute("aria-valuenow", "-60");
  m.setAttribute("aria-valuetext", "Silent");
}

/* ---------- The words and the choices ---------- */
function announce(text) { if ($("ls-now").textContent !== text) $("ls-now").textContent = text; }

function renderTransport() {
  const btn = $("ls-play");
  btn.dataset.playing = String(state.playing);
  $("ls-play-label").textContent = state.playing ? "Stop" : "Play";
  page.onTransport(state.playing);
  const how = { mine: "through your EQ", start: "through the starting point", flat: "flat" }[state.path];
  if (!state.playing) { announce(`Stopped. Set to play ${how}.`); return; }
  const what = state.source === "pink" ? "pink noise"
    : state.source === "note" ? `${notes[state.noteIndex].note} on the bass`
    : `your file, ${state.file.name}`;
  announce(`Playing ${what}, ${how}.`);
}

function renderMatchNote() {
  const l = loudness();
  const than = (db) => (Math.abs(db) < 0.1 ? "about as loud as flat"
    : `${formatDb(Math.abs(db)).replace("+", "")} ${db > 0 ? "louder" : "quieter"} than flat`);
  const lines = ["start", ...(page.changed() ? ["mine"] : [])].map((k) => `${PATH_NAME[k]} is ${than(l[k])}.`);
  if (state.source === "file") lines.push("That is worked out for pink noise; your recording may differ a little.");
  lines.push(state.match ? "The louder ones are turned down to meet the quietest."
    : "Matching is off, and louder nearly always sounds better, so judge with care. Boosts will get louder.");
  $("ls-match-note").textContent = lines.join(" ");
}

function renderNoteInfo() {
  const n = notes[state.noteIndex];
  const parts = [`${n.played}.`];
  if (n.belowHpf) parts.push(`Below the HPF’s 80 Hz corner, so with the HPF in you hear mostly its overtones.`);
  if (n.lmReaches) parts.push("The LM sweep reaches this note.");
  $("ls-note-info").textContent = parts.join(" ");
}

/** Choose what is heard; call update() after it. */
export function setPath(path) {
  state.path = path;
  $(`ls-path-${path}`).checked = true;
}

/** After the page's EQ or the path changes: glide to it and say so. */
export function update() {
  setStrips();
  setPathGains();
  renderMatchNote();
  renderTransport();
}

function renderSource() {
  $("ls-note-box").hidden = state.source !== "note";
  $("ls-file-box").hidden = state.source !== "file";
  renderNoteInfo();
}

async function chooseFile(file) {
  const info = $("ls-file-info");
  if (!file) return;
  if (file.size > MAX_FILE_BYTES) { info.textContent = "That file is over 60 MB. Try a shorter clip."; return; }
  const a = ensureAudio();
  if (!a) { info.textContent = "Sound isn’t available in this browser."; return; }
  info.textContent = "Reading the file…";
  try {
    const buffer = await a.ctx.decodeAudioData(await file.arrayBuffer());
    // Set its level to match the test signals, but never turn it up.
    let sum = 0, count = 0;
    for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
      const d = buffer.getChannelData(ch);
      for (let i = 0; i < d.length; i += 4) { sum += d[i] * d[i]; count++; }
    }
    const rmsDb = count && sum > 0 ? 10 * Math.log10(sum / count) : -Infinity;
    const trimDb = isFinite(rmsDb) ? Math.min(0, PINK_RMS_DB - rmsDb) : 0;
    state.file = { name: file.name, buffer, trimDb };
    if (!state.playing) a.ctx.suspend().catch(() => {});
    const secs = Math.round(buffer.duration);
    info.textContent = `${file.name}, ${secs} second${secs === 1 ? "" : "s"}, looped.` +
      (trimDb < -0.5 ? ` Turned down ${formatDb(-trimDb).replace("+", "")} to sit level with the test signals.` : "");
    if (state.playing && state.source === "file") { startSource(); renderTransport(); }
  } catch (e) {
    state.file = null;
    info.textContent = "That file couldn’t be played. Try a WAV, MP3 or M4A file.";
  }
}

function renderVolume() {
  $("ls-vol-out").textContent = formatDb(state.volumeDb);
  const v = $("ls-vol");
  v.style.setProperty("--a", "0%");
  v.style.setProperty("--b", `${((state.volumeDb - Number(v.min)) / (Number(v.max) - Number(v.min))) * 100}%`);
}
/** Wire the player's controls up. Call once, when eqOf() can answer. */
export function startPlayer(options) {
  page = { ...page, ...options };
  if (options.path) setPath(options.path);

  $("ls-play").addEventListener("click", () => (state.playing ? stop() : play()));
  for (const r of document.querySelectorAll('input[name="ls-path"]')) {
    r.addEventListener("change", () => {
      state.path = r.value;
      setPathGains();
      renderTransport();
      page.onChange();
    });
  }
  $("ls-match").addEventListener("change", (e) => {
    state.match = e.target.checked;
    setPathGains();
    renderMatchNote();
    page.onChange();
  });
  for (const r of document.querySelectorAll('input[name="ls-src"]')) {
    r.addEventListener("change", () => {
      state.source = r.value;
      setPathGains();
      renderSource();
      renderMatchNote();
      page.onChange();
      if (state.playing) {
        if (state.source === "file" && !state.file) { stopSource(); stop(); announce("Choose an audio file, then press Play."); }
        else { startSource(); renderTransport(); }
      }
    });
  }
  notes.forEach((n, i) => $("ls-note").append(new Option(`${n.note} · ${n.hz} Hz${n.open ? ` · open ${n.open}` : ""}`, String(i))));
  $("ls-note").value = String(state.noteIndex);
  $("ls-note").addEventListener("change", (e) => {
    state.noteIndex = Number(e.target.value);
    setPathGains();
    renderNoteInfo();
    renderMatchNote();
    page.onChange();
    if (state.playing && state.source === "note") { startSource(); renderTransport(); }
  });
  $("ls-file").addEventListener("change", (e) => chooseFile(e.target.files?.[0]));
  $("ls-vol").value = String(state.volumeDb);
  $("ls-vol").addEventListener("input", (e) => {
    state.volumeDb = Number(e.target.value);
    renderVolume();
    page.onChange();
    if (audio) audio.volume.gain.setTargetAtTime(dbToGain(state.volumeDb), audio.ctx.currentTime, RAMP);
  });
  // Leaving the page stops the sound.
  addEventListener("pagehide", () => { if (state.playing) stop(); });

  renderVolume();
  renderSource();
  resetMeter();
  update();
}
