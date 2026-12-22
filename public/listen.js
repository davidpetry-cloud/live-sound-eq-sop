/* Listen page (listen.html): a channel's starting point, through Web Audio.
 *
 * The maths lives in src/listen.js, where the test suite holds it to the
 * channel cards' curves, and the sound itself in player.js, shared with the
 * strip simulator. This file is the page: the channel, the EQ controls and the
 * drawing. The channel data is part of the site's own code, so nothing is
 * fetched or sent.
 */
import { allChannels, CONSOLE } from "./src/data.js?v=dd90de13";
import { resolveStatus } from "./vendor/attestation-ledger/index.js?v=cb92bb90";
import {
  BANDS, startingPoint, nodeSpecs, responseDb, logFreqs, formatDb, formatHz, describeBands, channelLabel,
  channelSlug, rangesOf, trustText, STATUS_LABEL, heardEq, sameEq, sweepSteps, nearestStep, formatSweep, toHz,
  LM_HZ, HM_HZ
} from "./src/listen.js?v=925c7ca6";
import { player, notes, FLAT, startPlayer, setPath, update } from "./player.js?v=f81cbfc4";

const $ = (id) => document.getElementById(id);
const MINUS = "−";

/* ---------- State ---------- */
const channels = allChannels().map((c) => ({ ...c, status: resolveStatus(c), slug: channelSlug(c) }));
const state = {
  channel: null,
  start: null,                   // startingPoint() of the channel
  eq: null,                      // your EQ: a copy of start that the controls change
  on: { hf: true, hm: true, lm: true, lf: true }    // your bands in or out; the HPF's switch is eq.hpfIn
};

const mine = () => heardEq(state.eq, state.on);
const eqOf = (path) => (path === "mine" ? mine() : path === "start" ? state.start : FLAT);
const changed = () => !sameEq(state.eq, state.start) || Object.values(state.on).includes(false);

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
  const heard = nodeSpecs(eqOf(player.path));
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
  const showFull = !sameEq(eqOf(player.path), state.start);
  if (showFull && full.length) parts.push(el("path", { class: "c-start", d: pathOf(full) }));
  if (player.source === "note") {
    const x = xOf(notes[player.noteIndex].hz);
    parts.push(el("line", { class: "c-note", x1: x, x2: x, y1: PAD.t, y2: H - PAD.b }));
  }
  parts.push(el("path", { class: "c-live", d: pathOf(heard) }));
  svg.replaceChildren(...parts);
  $("ls-legend-full").hidden = !(showFull && full.length);
  $("ls-legend-note").hidden = player.source !== "note";
  $("ls-legend-note-text").textContent = player.source === "note" ? `${notes[player.noteIndex].note}, ${notes[player.noteIndex].hz} Hz` : "";

  // The same picture in words.
  let words;
  if (player.path === "flat") words = "You are hearing it flat: no EQ.";
  else if (!heard.length) words = "Every band is out or at 0 dB, so this sounds the same as flat.";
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
    const n = heard.length;
    const said = [
      hi.db > 0.5 ? `most boost ${formatDb(hi.db)} around ${formatHz(hi.f)}` : "no boost",
      lo.db < -0.5 ? `deepest cut ${formatDb(lo.db)} around ${formatHz(lo.f)}` : "no cut"
    ];
    if (hpf) said.push("low end rolled off below 80 Hz");
    const who = player.path === "start" ? "the starting point" : changed() ? "your EQ" : "your EQ, which still matches the starting point";
    words = `You are hearing ${who}, ${n} band${n === 1 ? "" : "s"} working: ${said.join("; ")}.`;
  }
  $("ls-curve-desc").textContent = words;
}

/* ---------- Rendering the controls ---------- */
/* The sliders: a gain in dB, or a step along a sweep. */
const GAIN_BANDS = ["hf", "hm", "lm", "lf"];
const SWEEPS = {
  hm: { steps: sweepSteps(HM_HZ, channels.map((c) => startingPoint(c.bands).hmHz)), marks: CONSOLE.hmPanelMarks },
  lm: { steps: sweepSteps(LM_HZ, channels.map((c) => startingPoint(c.bands).lmHz)), marks: CONSOLE.lmPanelMarks }
};

function setSlider(id, value, text, from) {
  const r = $(id), pos = (v) => ((v - Number(r.min)) / (Number(r.max) - Number(r.min))) * 100;
  if (r.value !== String(value)) r.value = String(value);
  r.setAttribute("aria-valuetext", text);
  $(`${id}-out`).textContent = text;
  r.style.setProperty("--a", `${Math.min(pos(from), pos(value))}%`);
  r.style.setProperty("--b", `${Math.max(pos(from), pos(value))}%`);
}

function drawTicks() {
  for (const [b, { steps, marks }] of Object.entries(SWEEPS)) {
    $(`ls-${b}-hz`).max = String(steps.length - 1);
    let last = -1;
    $(`ls-${b}-hz-ticks`).replaceChildren(...marks.map((m, i) => {
      const t = document.createElement("span"), at = nearestStep(steps, toHz(m)) / (steps.length - 1);
      t.textContent = m.replace(" Hz", "");
      t.style.setProperty("--p", String(at));
      // On a narrow screen a mark too close to its neighbour keeps its line and loses its number.
      if (i && i < marks.length - 1 && (at - last < 0.13 || 1 - at < 0.13)) t.className = "minor"; else last = at;
      return t;
    }));
  }
}

function renderBands() {
  const was = describeBands(state.start), e = state.eq, st = state.start;
  $("ls-b-hpf").checked = e.hpfIn;
  for (const b of GAIN_BANDS) {
    $(`ls-b-${b}`).checked = state.on[b];
    setSlider(`ls-${b}-db`, e[b], formatDb(e[b]), 0);
    if (SWEEPS[b]) setSlider(`ls-${b}-hz`, nearestStep(SWEEPS[b].steps, e[`${b}Hz`]), formatSweep(e[`${b}Hz`]), 0);
  }
  for (const b of BANDS) {
    const isIn = b === "hpf" ? e.hpfIn : state.on[b];
    const moved = b === "hpf" ? e.hpfIn !== st.hpfIn : !isIn || e[b] !== st[b] || (SWEEPS[b] && e[`${b}Hz`] !== st[`${b}Hz`]);
    $(`ls-in-${b}`).textContent = isIn ? "In" : "Out";
    $(`ls-d-${b}`).textContent = `Starting point: ${was[b].charAt(0).toLowerCase()}${was[b].slice(1)}${moved ? ". Changed" : ""}`;
    $(`ls-d-${b}`).classList.toggle("moved", Boolean(moved));
  }
  $("ls-reset").setAttribute("aria-disabled", String(!changed()));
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
  drawCurve();
  $("ls-strip").href = `strip.html#${state.channel.slug}`;
}

/* ---------- Choosing things ---------- */
function selectChannel(slug, { push = true } = {}) {
  const c = channels.find((x) => x.slug === slug) ?? channels[0];
  state.channel = c;
  state.start = startingPoint(c.bands);
  startAgain();
  $("ls-channel").value = c.slug;
  if (push) history.replaceState(null, "", `${location.pathname}${location.search}#${c.slug}`);
  setPath("start");
  update();
  renderAll();
}

/** Your EQ goes back to a copy of the starting point, every band in. */
function startAgain() {
  state.eq = { ...state.start };
  for (const b of GAIN_BANDS) state.on[b] = true;
}

/** After any change to your EQ: hear it, whatever was playing before. */
function eqChanged() {
  setPath("mine");
  update();
  renderBands();
  drawCurve();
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
}

/* ---------- Wiring ---------- */
$("ls-channel").addEventListener("change", (e) => selectChannel(e.target.value));
addEventListener("hashchange", () => selectChannel(decodeURIComponent(location.hash.slice(1)), { push: false }));


$("ls-b-hpf").addEventListener("change", (e) => { state.eq.hpfIn = e.target.checked; eqChanged(); });
for (const b of GAIN_BANDS) {
  $(`ls-b-${b}`).addEventListener("change", (e) => { state.on[b] = e.target.checked; eqChanged(); });
  // Moving a band that is out puts it back in, so you always hear what you move.
  $(`ls-${b}-db`).addEventListener("input", (e) => { state.eq[b] = Number(e.target.value); state.on[b] = true; eqChanged(); });
  if (SWEEPS[b]) $(`ls-${b}-hz`).addEventListener("input", (e) => {
    state.eq[`${b}Hz`] = SWEEPS[b].steps[Number(e.target.value)]; state.on[b] = true; eqChanged();
  });
}
$("ls-reset").addEventListener("click", () => {
  if (!changed()) return;
  startAgain();
  eqChanged();
});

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

/* ---------- Start ---------- */
applyMode(document.documentElement.getAttribute("data-mode") || "dark");
fillPickers();
drawTicks();
selectChannel(decodeURIComponent(location.hash.slice(1)), { push: false });
startPlayer({ eqOf, changed, onChange: drawCurve });
$("ls-body").hidden = false;
