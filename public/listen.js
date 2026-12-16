/* Listen page (listen.html): a channel's starting point, through Web Audio.
 *
 * The maths lives in src/listen.js, where the test suite holds it to the
 * channel cards' curves. This file is the page: the controls, the audio graph
 * and the drawing. Three rules shape it:
 *   - No sound until the person presses Play. The audio context is only made
 *     when they press it (or choose a file, which it must decode), and it is
 *     kept suspended whenever nothing is playing.
 *   - Never loud. Volume starts at −30 dB, level matching only ever turns a
 *     path down, and a hard ceiling holds the output at or under −1 dBFS.
 *   - Nothing leaves the page. The channel data is part of the site's own code,
 *     and a chosen file is decoded in the browser. Nothing is fetched or sent.
 */
import { allChannels, CONSOLE } from "./src/data.js?v=dd90de13";
import { resolveStatus } from "./vendor/attestation-ledger/index.js?v=cb92bb90";
import { bassNotes } from "./src/reference.js?v=11bf0e01";
import {
  SAMPLE_RATE, BANDS, BASS_HARMONICS, startingPoint, activeBands, nodeSpecs, responseDb,
  logFreqs, CEILING_DB, ceilingCurve, pinkLoudnessDb, toneLoudnessDb, matchGains, dbToGain, formatDb, formatHz,
  describeBands, channelLabel, channelSlug, rangesOf, trustText, STATUS_LABEL
} from "./src/listen.js?v=2956f9de";

const $ = (id) => document.getElementById(id);
const MINUS = "−";
const PINK_RMS_DB = -20;          // test signals and files are set to this level
const MAX_FILE_BYTES = 60 * 1024 * 1024;
const RAMP = 0.012;               // seconds: fast enough to feel instant, slow enough not to click

/* ---------- State ---------- */
const channels = allChannels().map((c) => ({ ...c, status: resolveStatus(c), slug: channelSlug(c) }));
const notes = bassNotes(CONSOLE);
const state = {
  channel: null,
  start: null,                   // startingPoint() of the channel
  on: Object.fromEntries(BANDS.map((b) => [b, true])),
  path: "eq",                    // "eq" or "flat"
  match: true,
  source: "pink",
  noteIndex: Math.max(0, notes.findIndex((n) => n.note === "E1")),
  file: null,                    // { name, buffer, trimDb }
  volumeDb: -30,
  playing: false
};

/* ---------- Audio graph ----------
   source → bus ─┬→ [HPF → LF → LM → HM → HF] → route ─→ eqGain ─┐
                 └──────────────────────────────────── flatGain ─┴→ volume
   volume → ceiling (nothing past −1 dBFS) → analyser → speakers */
let audio = null;

function ensureAudio() {
  if (audio) return audio;
  let ctx = null;
  for (const opts of [{ sampleRate: SAMPLE_RATE, latencyHint: "playback" }, { latencyHint: "playback" }]) {
    try { ctx = new AudioContext(opts); break; } catch (e) { ctx = null; }
  }
  if (!ctx) return null;

  const bus = ctx.createGain();
  const eqGain = ctx.createGain();
  const flatGain = ctx.createGain();
  const volume = ctx.createGain();
  // The ceiling stops anything above −1 dBFS. No oversampling: its smoothing
  // filters can ring a little past the curve's limit.
  const ceiling = ctx.createWaveShaper();
  ceiling.curve = ceilingCurve(CEILING_DB);
  ceiling.oversample = "none";
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 2048;

  bus.connect(flatGain).connect(volume);
  eqGain.connect(volume);
  volume.connect(ceiling).connect(analyser).connect(ctx.destination);
  eqGain.gain.value = 0;
  flatGain.gain.value = 0;
  volume.gain.value = dbToGain(state.volumeDb);

  audio = { ctx, bus, eqGain, flatGain, volume, analyser, route: null, source: null, pink: null, timer: 0 };
  const rate = ctx.sampleRate;
  $("ls-rate").textContent = rate === SAMPLE_RATE
    ? ""
    : `Your browser plays audio at ${Math.round(rate / 100) / 10} kHz, so the very top octave differs slightly from the curve on the card.`;
  return audio;
}

/** Build the filter chain for the bands that are in, and crossfade to it. */
function rebuildRoute() {
  if (!audio) return;
  const { ctx, bus, eqGain } = audio;
  const t = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.value = 0;
  let node = bus;
  const filters = nodeSpecs(state.start, state.on).map((spec) => {
    const f = ctx.createBiquadFilter();
    f.type = spec.type;
    f.frequency.value = spec.frequency;
    f.Q.value = spec.Q;
    f.gain.value = spec.gain;
    node.connect(f);
    node = f;
    return f;
  });
  node.connect(out).connect(eqGain);
  out.gain.setTargetAtTime(1, t, RAMP);
  const old = audio.route;
  if (old) {
    old.out.gain.setTargetAtTime(0, t, RAMP);
    setTimeout(() => {
      try { bus.disconnect(old.filters[0] ?? old.out); } catch (e) { /* already gone */ }
      for (const f of old.filters) f.disconnect();
      old.out.disconnect();
    }, 200);
  }
  audio.route = { filters, out };
}

/** How much louder the EQ path is than flat, for the current source. */
function loudnessDb() {
  const specs = nodeSpecs(state.start, state.on);
  if (state.source === "note") return toneLoudnessDb(specs, notes[state.noteIndex].hz);
  return pinkLoudnessDb(specs);
}

function setPathGains() {
  if (!audio) return;
  const g = state.match ? matchGains(loudnessDb()) : { eqDb: 0, flatDb: 0 };
  const t = audio.ctx.currentTime;
  audio.eqGain.gain.setTargetAtTime(state.path === "eq" ? dbToGain(g.eqDb) : 0, t, RAMP);
  audio.flatGain.gain.setTargetAtTime(state.path === "flat" ? dbToGain(g.flatDb) : 0, t, RAMP);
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
    $("ls-file").focus();
    return;
  }
  const a = ensureAudio();
  if (!a) { announce("Sound isn’t available in this browser."); return; }
  if (a.ctx.state !== "running") {
    try { await a.ctx.resume(); } catch (e) { announce("Sound couldn’t start. Try again."); return; }
  }
  if (!audio.route) rebuildRoute();
  setPathGains();
  startSource();
  state.playing = true;
  meterLoop();
  renderTransport();
}

function stop() {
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

/* ---------- Drawing the curve ---------- */
const W = 600, H = 220, PAD = { l: 40, r: 8, t: 10, b: 24 }, DB = 18;
const FREQS = logFreqs(200);
const xOf = (f) => PAD.l + (Math.log10(f / 20) / 3) * (W - PAD.l - PAD.r);
const yOf = (db) => PAD.t + ((DB - Math.max(-DB, Math.min(DB, db))) / (2 * DB)) * (H - PAD.t - PAD.b);
const NS = "http://www.w3.org/2000/svg";

function el(name, attrs, text) {
  const e = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (text !== undefined) e.textContent = text;
  return e;
}

const pathOf = (specs) => FREQS.map((f, i) => `${i ? "L" : "M"}${xOf(f).toFixed(1)} ${yOf(responseDb(specs, f)).toFixed(1)}`).join("");

function drawCurve() {
  const svg = $("ls-curve");
  const full = nodeSpecs(state.start);
  const heard = state.path === "flat" ? [] : nodeSpecs(state.start, state.on);
  const parts = [];
  for (const f of [50, 200, 500, 2000, 5000]) parts.push(el("line", { class: "g-minor", x1: xOf(f), x2: xOf(f), y1: PAD.t, y2: H - PAD.b }));
  for (const [f, t] of [[100, "100"], [1000, "1k"], [10000, "10k"]]) {
    parts.push(el("line", { class: "g-major", x1: xOf(f), x2: xOf(f), y1: PAD.t, y2: H - PAD.b }));
    parts.push(el("text", { class: "ax", x: xOf(f), y: H - 6, "text-anchor": "middle" }, t));
  }
  for (const db of [-12, 12]) {
    parts.push(el("line", { class: "g-minor", x1: PAD.l, x2: W - PAD.r, y1: yOf(db), y2: yOf(db) }));
    parts.push(el("text", { class: "ax", x: PAD.l - 6, y: yOf(db) + 5, "text-anchor": "end" }, `${db > 0 ? "+" : MINUS}${Math.abs(db)}`));
  }
  parts.push(el("line", { class: "g-zero", x1: PAD.l, x2: W - PAD.r, y1: yOf(0), y2: yOf(0) }));
  parts.push(el("text", { class: "ax", x: PAD.l - 6, y: yOf(0) + 5, "text-anchor": "end" }, "0"));
  const showFull = state.path === "flat" || BANDS.some((b) => !state.on[b] && activeBands(state.start)[b]);
  if (showFull && full.length) parts.push(el("path", { class: "c-start", d: pathOf(full) }));
  if (state.source === "note") {
    const x = xOf(notes[state.noteIndex].hz);
    parts.push(el("line", { class: "c-note", x1: x, x2: x, y1: PAD.t, y2: H - PAD.b }));
  }
  parts.push(el("path", { class: "c-live", d: pathOf(heard) }));
  svg.replaceChildren(...parts);
  $("ls-legend-full").hidden = !(showFull && full.length);
  $("ls-legend-note").hidden = state.source !== "note";
  $("ls-legend-note-text").textContent = state.source === "note" ? `${notes[state.noteIndex].note}, ${notes[state.noteIndex].hz} Hz` : "";

  // The same picture in words.
  let words;
  if (state.path === "flat") words = "You are hearing it flat: no EQ.";
  else if (!heard.length) words = "Every band is out or flat, so this sounds the same as flat.";
  else {
    // The HPF's roll-off would always be the "deepest cut", so with it in,
    // cuts are read above its corner and the roll-off is named on its own.
    const hpf = heard.some((s) => s.band === "hpf");
    let lo = { db: Infinity }, hi = { db: -Infinity };
    for (const f of FREQS) {
      const db = responseDb(heard, f);
      if (db > hi.db) hi = { db, f };
      if ((!hpf || f >= 160) && db < lo.db) lo = { db, f };
    }
    const n = heard.length, of = full.length;
    const said = [
      hi.db > 0.5 ? `most boost ${formatDb(hi.db)} around ${formatHz(hi.f)}` : "no boost",
      lo.db < -0.5 ? `deepest cut ${formatDb(lo.db)} around ${formatHz(lo.f)}` : "no cut"
    ];
    if (hpf) said.push("low end rolled off below 80 Hz");
    words = `You are hearing ${n} of ${of} active band${of === 1 ? "" : "s"}: ${said.join("; ")}.`;
  }
  $("ls-curve-desc").textContent = words;
}

/* ---------- Rendering the controls ---------- */
function announce(text) { $("ls-now").textContent = text; }

function renderTransport() {
  const btn = $("ls-play");
  btn.dataset.playing = String(state.playing);
  $("ls-play-label").textContent = state.playing ? "Stop" : "Play";
  if (!state.playing) { announce("Stopped."); return; }
  const what = state.source === "pink" ? "pink noise"
    : state.source === "note" ? `${notes[state.noteIndex].note} on the bass`
    : `your file, ${state.file.name}`;
  announce(`Playing ${what}, ${state.path === "eq" ? "through the starting point" : "flat"}.`);
}

function renderMatchNote() {
  const db = loudnessDb();
  const louder = Math.abs(db) < 0.1 ? "about as loud as flat"
    : `${formatDb(Math.abs(db)).replace("+", "")} ${db > 0 ? "louder" : "quieter"} than flat`;
  const approx = state.source === "file" ? " (worked out for pink noise; your recording may differ a little)" : "";
  $("ls-match-note").textContent = state.match
    ? `The starting point is ${louder}${approx}, so the louder side is turned down to meet the other.`
    : `Off: the starting point is ${louder}${approx}. Louder nearly always sounds better, so judge with care.`;
}

function renderNoteInfo() {
  const n = notes[state.noteIndex];
  const parts = [`${n.played}.`];
  if (n.belowHpf) parts.push(`Below the HPF’s 80 Hz corner, so with the HPF in you hear mostly its overtones.`);
  if (n.lmReaches) parts.push("The LM sweep reaches this note.");
  $("ls-note-info").textContent = parts.join(" ");
}

function renderBands() {
  const words = describeBands(state.start), active = activeBands(state.start);
  for (const b of BANDS) {
    const box = $(`ls-b-${b}`);
    box.disabled = !active[b];
    box.checked = active[b] && state.on[b];
    $(`ls-d-${b}`).textContent = active[b] ? words[b] : `${words[b]}, nothing to switch`;
  }
  $("ls-all").disabled = BANDS.every((b) => !active[b] || state.on[b]);
}

function renderTrust() {
  const c = state.channel;
  const box = $("ls-trust");
  box.dataset.status = c.status;
  $("ls-mark-label").textContent = STATUS_LABEL[c.status] ?? "Proposed";
  $("ls-trust-text").textContent = trustText(c);
  const why = c.status === "proposed" && c.attestation?.rationale;
  $("ls-why").hidden = !why;
  $("ls-why-text").textContent = why || "";
  const ranges = Object.entries(rangesOf(c.bands));
  $("ls-range").hidden = !ranges.length;
  $("ls-range").textContent = ranges.length
    ? `The record gives a range for ${ranges.map(([band, r]) => `${band} (${r})`).join(", ")}. You hear the low end of each, as the card draws it.`
    : "";
}

function renderAll() {
  renderTrust();
  renderBands();
  renderMatchNote();
  renderNoteInfo();
  drawCurve();
  $("ls-note-box").hidden = state.source !== "note";
  $("ls-file-box").hidden = state.source !== "file";
  $("ls-strip").href = `strip.html#${state.channel.slug}`;
}

/* ---------- Choosing things ---------- */
function selectChannel(slug, { push = true } = {}) {
  const c = channels.find((x) => x.slug === slug) ?? channels[0];
  state.channel = c;
  state.start = startingPoint(c.bands);
  for (const b of BANDS) state.on[b] = true;
  $("ls-channel").value = c.slug;
  if (push) history.replaceState(null, "", `${location.pathname}${location.search}#${c.slug}`);
  if (audio) { rebuildRoute(); setPathGains(); }
  renderAll();
  if (state.playing) renderTransport();
}

function fillPickers() {
  const sel = $("ls-channel");
  const groups = new Map();
  for (const c of channels) {
    if (!groups.has(c.group)) groups.set(c.group, []);
    groups.get(c.group).push(c);
  }
  for (const [group, list] of groups) {
    const og = document.createElement("optgroup");
    og.label = group;
    for (const c of list) {
      const note = c.status === "attested" ? "" : ` — ${STATUS_LABEL[c.status]}`;
      og.append(new Option(`${channelLabel(c)}${note}`, c.slug));
    }
    sel.append(og);
  }
  const nsel = $("ls-note");
  notes.forEach((n, i) => nsel.append(new Option(`${n.note} · ${n.hz} Hz${n.open ? ` · open ${n.open}` : ""}`, String(i))));
  nsel.value = String(state.noteIndex);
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

/* ---------- Wiring ---------- */
$("ls-play").addEventListener("click", () => (state.playing ? stop() : play()));

$("ls-channel").addEventListener("change", (e) => selectChannel(e.target.value));
addEventListener("hashchange", () => selectChannel(decodeURIComponent(location.hash.slice(1)), { push: false }));

for (const r of document.querySelectorAll('input[name="ls-path"]')) {
  r.addEventListener("change", () => {
    state.path = r.value;
    setPathGains();
    drawCurve();
    if (state.playing) renderTransport();
  });
}
$("ls-match").addEventListener("change", (e) => {
  state.match = e.target.checked;
  setPathGains();
  renderMatchNote();
});

for (const r of document.querySelectorAll('input[name="ls-src"]')) {
  r.addEventListener("change", () => {
    state.source = r.value;
    setPathGains();
    renderAll();
    if (state.playing) {
      if (state.source === "file" && !state.file) { stopSource(); stop(); announce("Choose an audio file, then press Play."); }
      else { startSource(); renderTransport(); }
    }
  });
}
$("ls-note").addEventListener("change", (e) => {
  state.noteIndex = Number(e.target.value);
  setPathGains();
  renderNoteInfo();
  renderMatchNote();
  drawCurve();
  if (state.playing && state.source === "note") { startSource(); renderTransport(); }
});
$("ls-file").addEventListener("change", (e) => chooseFile(e.target.files?.[0]));

for (const b of BANDS) {
  $(`ls-b-${b}`).addEventListener("change", (e) => {
    state.on[b] = e.target.checked;
    rebuildRoute();
    setPathGains();
    renderBands();
    renderMatchNote();
    drawCurve();
  });
}
$("ls-all").addEventListener("click", () => {
  for (const b of BANDS) state.on[b] = true;
  rebuildRoute();
  setPathGains();
  renderBands();
  renderMatchNote();
  drawCurve();
});

function renderVolume() {
  $("ls-vol-out").textContent = formatDb(state.volumeDb);
  const v = $("ls-vol");
  v.style.setProperty("--a", "0%");
  v.style.setProperty("--b", `${((state.volumeDb - Number(v.min)) / (Number(v.max) - Number(v.min))) * 100}%`);
}
$("ls-vol").addEventListener("input", (e) => {
  state.volumeDb = Number(e.target.value);
  renderVolume();
  if (audio) audio.volume.gain.setTargetAtTime(dbToGain(state.volumeDb), audio.ctx.currentTime, RAMP);
});

// Leaving the page stops the sound.
addEventListener("pagehide", () => { if (state.playing) stop(); });

/* ---------- Theme: follows the device until the person chooses ---------- */
const modeBtn = $("mode");
function applyMode(mode) {
  document.documentElement.setAttribute("data-mode", mode);
  const next = mode === "dark" ? "light" : "dark";
  $("modeLabel").textContent = `Switch to ${next}`;
  modeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
}
modeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-mode") === "dark" ? "light" : "dark";
  try { localStorage.setItem("eq-sop-theme", next); } catch (e) { /* private mode */ }
  applyMode(next);
});
matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
  let saved = null;
  try { saved = localStorage.getItem("eq-sop-theme"); } catch (err) { /* private mode */ }
  if (!saved) applyMode(e.matches ? "light" : "dark");
});

/* ---------- Start ---------- */
applyMode(document.documentElement.getAttribute("data-mode") || "dark");
fillPickers();
$("ls-vol").value = String(state.volumeDb);
renderVolume();
selectChannel(decodeURIComponent(location.hash.slice(1)), { push: false });
resetMeter();
$("ls-body").hidden = false;
