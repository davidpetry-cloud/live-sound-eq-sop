/**
 * Listen page core: a channel's starting point as Web Audio filters.
 *
 * Pure functions only (no DOM, no audio), so the test suite can hold them to
 * the channel cards' curve maths in public/app.js.
 *
 * The WZ3 strip, as the cards and the simulator draw it:
 *   HPF  80 Hz, 12 dB/octave (Butterworth), in or out
 *   LF   shelf at 80 Hz        HF  shelf at 12 kHz      (shelf slope 1)
 *   LM   peak, 35 Hz - 1 kHz   HM  peak, 500 Hz - 15 kHz (Q 1.8)
 *   All gain bands ±15 dB in whole steps
 *
 * Web Audio's BiquadFilterNode uses the same cookbook filters as app.js, with
 * one difference in units: a "highpass" node takes Q in decibels, so the
 * Butterworth Q of 0.7071 is passed as 20·log10(0.7071) ≈ −3.01 dB. Shelves
 * ignore Q and use slope 1, as the cards do. The page runs its audio at
 * 96 kHz, the rate the cards' curves are drawn at, so what you hear is the
 * shape you see.
 */
export const SAMPLE_RATE = 96000;
export const HPF_HZ = 80;
export const LF_SHELF_HZ = 80;
export const HF_SHELF_HZ = 12000;
export const PEAK_Q = 1.8;
export const BUTTERWORTH_Q = Math.SQRT1_2;
/** Highpass Q as Web Audio wants it: in dB. */
export const HPF_Q_DB = 20 * Math.log10(BUTTERWORTH_Q);
export const GAIN_LIMIT_DB = 15;
export const LM_HZ = { min: 35, max: 1000 };
export const HM_HZ = { min: 500, max: 15000 };

/** Strip order, top to bottom, as on the console. */
export const BANDS = ["hpf", "hf", "hm", "lm", "lf"];

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const clampGain = (db) => clamp(Math.round(db), -GAIN_LIMIT_DB, GAIN_LIMIT_DB);

/**
 * "3.5 kHz" → 3500, "park 15k" → 15000, "0 dB" → null (band off), else NaN.
 * The same reading as toHz() in src/data.js and the simulator's channel.dart.
 */
export function toHz(label) {
  if (label === null || label === undefined || label === "0 dB") return null;
  if (typeof label === "number") return label;
  if (label === "park 15k") return 15000;
  const value = parseFloat(label);
  if (Number.isNaN(value)) return NaN;
  return /k/i.test(label) ? value * 1000 : value;
}

/** A gain as both ends of its range: 3 → [3, 3]; "−2 dB to +2 dB" → [−2, 2]. */
export function ends(v) {
  if (typeof v === "number") return [v, v];
  const found = (String(v ?? "").match(/[−+-]?\d+(\.\d+)?/g) || []).map((x) => parseFloat(x.replace("−", "-")));
  if (!found.length) return [0, 0];
  return [found[0], found.length > 1 ? found[1] : found[0]];
}

/**
 * A record's bands as a strip setting. end 0 is the low end of a range, as
 * the channel cards and the simulator use for the starting point.
 * A band whose frequency is "0 dB" (switched off) is off whatever its gain says.
 */
export function startingPoint(b, end = 0) {
  const lmHz = toHz(b.lmF), hmHz = toHz(b.hmF);
  const lmOn = lmHz !== null && !Number.isNaN(lmHz);
  const hmOn = hmHz !== null && !Number.isNaN(hmHz);
  return {
    hpfIn: b.hpf === "IN",
    hf: clampGain(ends(b.hf)[end]),
    hmHz: hmOn ? clamp(hmHz, HM_HZ.min, HM_HZ.max) : 3000,
    hm: hmOn ? clampGain(ends(b.hmD)[end]) : 0,
    lmHz: lmOn ? clamp(lmHz, LM_HZ.min, LM_HZ.max) : 300,
    lm: lmOn ? clampGain(ends(b.lmD)[end]) : 0,
    lf: clampGain(ends(b.lf)[end])
  };
}

/** Which bands do anything in this setting. A band at 0 dB is flat, so it is left out. */
export function activeBands(s) {
  return {
    hpf: s.hpfIn, hf: s.hf !== 0, hm: s.hm !== 0, lm: s.lm !== 0, lf: s.lf !== 0
  };
}

/**
 * The BiquadFilterNode settings for a strip, in signal order (HPF first, as
 * the console's HPF sits pre-EQ). `on` switches bands out for listening; a
 * band that is off, or flat, is left out of the chain entirely.
 */
export function nodeSpecs(s, on = {}) {
  const use = (band) => on[band] !== false && activeBands(s)[band];
  const out = [];
  if (use("hpf")) out.push({ band: "hpf", type: "highpass", frequency: HPF_HZ, Q: HPF_Q_DB, gain: 0 });
  if (use("lf")) out.push({ band: "lf", type: "lowshelf", frequency: LF_SHELF_HZ, Q: 1, gain: s.lf });
  if (use("lm")) out.push({ band: "lm", type: "peaking", frequency: s.lmHz, Q: PEAK_Q, gain: s.lm });
  if (use("hm")) out.push({ band: "hm", type: "peaking", frequency: s.hmHz, Q: PEAK_Q, gain: s.hm });
  if (use("hf")) out.push({ band: "hf", type: "highshelf", frequency: HF_SHELF_HZ, Q: 1, gain: s.hf });
  return out;
}

/**
 * Magnitude in dB of one node at f Hz, computed with the Web Audio
 * specification's own coefficient formulas (Audio EQ Cookbook, as the spec
 * states them). The tests hold this to app.js; the browser's
 * getFrequencyResponse() gives the same numbers for the same settings.
 */
export function specDb(spec, f, fs = SAMPLE_RATE) {
  const A = 10 ** (spec.gain / 40);
  const w0 = 2 * Math.PI * spec.frequency / fs, c = Math.cos(w0), sn = Math.sin(w0);
  let b, a;
  if (spec.type === "highpass") {
    const al = sn / (2 * 10 ** (spec.Q / 20));
    b = [(1 + c) / 2, -(1 + c), (1 + c) / 2]; a = [1 + al, -2 * c, 1 - al];
  } else if (spec.type === "peaking") {
    const al = sn / (2 * spec.Q);
    b = [1 + al * A, -2 * c, 1 - al * A]; a = [1 + al / A, -2 * c, 1 - al / A];
  } else {
    const al = sn / 2 * Math.SQRT2, rA = 2 * Math.sqrt(A) * al;
    if (spec.type === "lowshelf") {
      b = [A * ((A + 1) - (A - 1) * c + rA), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - rA)];
      a = [(A + 1) + (A - 1) * c + rA, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - rA];
    } else {
      b = [A * ((A + 1) + (A - 1) * c + rA), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - rA)];
      a = [(A + 1) - (A - 1) * c + rA, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - rA];
    }
  }
  const w = 2 * Math.PI * f / fs, c1 = Math.cos(w), c2 = Math.cos(2 * w), s1 = Math.sin(w), s2 = Math.sin(2 * w);
  const nr = b[0] + b[1] * c1 + b[2] * c2, ni = b[1] * s1 + b[2] * s2;
  const dr = a[0] + a[1] * c1 + a[2] * c2, di = a[1] * s1 + a[2] * s2;
  return 10 * Math.log10((nr * nr + ni * ni) / (dr * dr + di * di));
}

/** The chain's total response in dB at f Hz. */
export function responseDb(specs, f, fs = SAMPLE_RATE) {
  return specs.reduce((sum, spec) => sum + specDb(spec, f, fs), 0);
}

/** n log-spaced frequencies from lo to hi Hz. */
export function logFreqs(n = 240, lo = 20, hi = 20000) {
  return Array.from({ length: n }, (_, i) => lo * (hi / lo) ** (i / (n - 1)));
}

/**
 * How much louder the EQ'd signal is than flat, in dB, for a source with
 * equal energy per octave (pink noise, and roughly most mixes). Power is
 * averaged over log-spaced frequencies, 20 Hz to 20 kHz.
 */
export function pinkLoudnessDb(specs) {
  const fs = logFreqs(480);
  const mean = fs.reduce((sum, f) => sum + 10 ** (responseDb(specs, f) / 10), 0) / fs.length;
  return 10 * Math.log10(mean);
}

/**
 * The harmonics of the page's bass tone, fundamental first: a round,
 * plucked-string spectrum that falls away as it climbs, so the low bands
 * (HPF, LF shelf, LM) are what changes it most.
 */
export const BASS_HARMONICS = [1, 0.7, 0.5, 0.36, 0.26, 0.19, 0.14, 0.1, 0.07, 0.05, 0.035, 0.025];

/**
 * How much louder the EQ'd tone is than flat, in dB, for a steady tone at
 * f0 with these harmonic amplitudes. Exact for a steady tone: each
 * harmonic's power is scaled by the chain's response at its frequency.
 */
export function toneLoudnessDb(specs, f0, harmonics = BASS_HARMONICS) {
  let flat = 0, eq = 0;
  harmonics.forEach((a, i) => {
    const f = f0 * (i + 1);
    if (f >= SAMPLE_RATE / 2) return;
    flat += a * a;
    eq += a * a * 10 ** (responseDb(specs, f) / 10);
  });
  return flat > 0 ? 10 * Math.log10(eq / flat) : 0;
}

/** Decibels to a gain multiplier. */
export const dbToGain = (db) => 10 ** (db / 20);

/**
 * Level matching for a fair comparison. Louder nearly always sounds better,
 * so every path is turned down to meet the quietest one. None is ever turned
 * up: matching can only make the page quieter. Takes how loud each path is
 * against flat, { flat: 0, start: 1.5, … }, and gives each one's gain in dB.
 */
export function matchLevels(loudness) {
  const quietest = Math.min(...Object.values(loudness));
  return Object.fromEntries(Object.entries(loudness).map(([k, db]) => [k, quietest - db || 0]));
}

/**
 * The setting that is really heard: a gain band switched out does nothing, so
 * it is the same as that band at 0 dB. The HPF's own switch is s.hpfIn.
 */
export function heardEq(s, on = {}) {
  const g = (band) => (on[band] === false ? 0 : s[band]);
  return { ...s, lf: g("lf"), lm: g("lm"), hm: g("hm"), hf: g("hf") };
}

/** Whether two settings sound the same. A flat band's frequency makes no difference. */
export function sameEq(a, b) {
  const key = (s) => [s.hpfIn, s.lf, s.lm && s.lmHz, s.lm, s.hm && s.hmHz, s.hm, s.hf].join();
  return key(a) === key(b);
}

/** Marks printed round the WZ3's sweep knobs, and the third-octave centres. */
const LANDMARKS = [
  35, 45, 70, 180, 250, 400, 1000, 500, 700, 3000, 4000, 6000, 15000,
  40, 50, 63, 80, 100, 125, 160, 200, 315, 630, 800,
  1250, 1600, 2000, 2500, 3150, 5000, 6300, 8000, 10000, 12500
];

/** The resolution a panel reading has: 1 Hz below 100 Hz, up to 500 Hz above 10 kHz. */
function roundHz(hz) {
  const step = hz < 100 ? 1 : hz < 1000 ? 5 : hz < 2000 ? 50 : hz < 10000 ? 100 : 500;
  return Math.round(hz / step) * step;
}

/**
 * A sweep slider's steps, low to high: the same ones the strip simulator uses
 * (strip/lib/sweep.dart). About a 24th of an octave each, with the panel's
 * marks and any `extra` values always among them.
 */
export function sweepSteps({ min, max }, extra = []) {
  const fixed = [...new Set([min, max, ...[...LANDMARKS, ...extra].filter((f) => f >= min && f <= max)])];
  const n = Math.round(Math.log2(max / min) * 24), steps = new Set(fixed);
  for (let i = 1; i < n; i++) {
    const f = roundHz(min * (max / min) ** (i / n));
    if (fixed.every((x) => Math.abs(Math.log2(f / x)) > 1 / 48)) steps.add(f);
  }
  return [...steps].sort((a, b) => a - b);
}

/** The step nearest hz, measured in octaves. */
export function nearestStep(steps, hz) {
  let best = 0;
  steps.forEach((f, i) => { if (Math.abs(Math.log(f / hz)) < Math.abs(Math.log(steps[best] / hz))) best = i; });
  return best;
}

/** A sweep's reading, exact enough to tell neighbouring steps apart: "3.15 kHz". */
export const formatSweep = (hz) => (hz < 1000 ? `${Math.round(hz)} Hz` : `${Number((hz / 1000).toFixed(2))} kHz`);

const MINUS = "−";

/** "+3 dB", "0 dB", "−4 dB", with a true minus sign. */
export function formatDb(db) {
  const n = Math.round(db * 10) / 10;
  if (n === 0) return "0 dB";
  return `${n > 0 ? "+" : MINUS}${Math.abs(n)} dB`;
}

/** "350 Hz", "3.5 kHz", "12 kHz": as precise as the console's markings. */
export function formatHz(hz) {
  if (hz < 1000) return `${Math.round(hz)} Hz`;
  const k = hz < 10000 ? Math.round(hz / 100) / 10 : Math.round(hz / 1000);
  return `${k} kHz`;
}

/** The page's hard ceiling, in dBFS. Nothing it plays goes above this. */
export const CEILING_DB = -1;

/**
 * A WaveShaper curve that passes everything below the ceiling untouched and
 * stops anything above it. A compressor can't do this job in Web Audio: it
 * adds make-up gain of its own, which would make quiet sound louder.
 */
export function ceilingCurve(db = CEILING_DB, n = 4097) {
  const peak = 10 ** (db / 20), curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    curve[i] = Math.max(-peak, Math.min(peak, x));
  }
  return curve;
}

/** Each band of a strip in words, top to bottom of the strip. */
export function describeBands(s) {
  return {
    hpf: s.hpfIn ? "In, 80 Hz" : "Out",
    hf: s.hf === 0 ? "Flat" : `${formatDb(s.hf)} shelf at 12 kHz`,
    hm: s.hm === 0 ? "Flat" : `${formatDb(s.hm)} at ${formatHz(s.hmHz)}`,
    lm: s.lm === 0 ? "Flat" : `${formatDb(s.lm)} at ${formatHz(s.lmHz)}`,
    lf: s.lf === 0 ? "Flat" : `${formatDb(s.lf)} shelf at 80 Hz`
  };
}

/** "TOM (FLOOR)", as the rest of the site names channels. */
export const channelLabel = (c) => (c.variant ? `${c.name} (${c.variant})` : c.name);

/** A short, URL-safe key for the address bar: "tom-floor". */
export const channelSlug = (c) =>
  channelLabel(c).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** The two desk simulators, which open with one channel's starting point loaded. */
export const QU5_URL = "https://davidpetry-cloud.github.io/signal-path/library/qu-5.html";
export const WZ4_URL = "https://davidpetry-cloud.github.io/signal-path/library/wz4-16-2.html";

/**
 * A link that puts this record on a desk simulator. The values follow the #,
 * which browsers never send to a server. The simulator checks every one and
 * refuses the whole link if any is unknown or out of range.
 */
function deskLink(url, c, status) {
  const s = startingPoint(c.bands);
  const q = [["sop", channelSlug(c)], ["st", status], ["hpf", s.hpfIn ? "in" : "out"],
    ["lf", s.lf], ["lmf", s.lmHz], ["lm", s.lm], ["hmf", s.hmHz], ["hm", s.hm], ["hf", s.hf]];
  return `${url}#${q.map(([k, v]) => `${k}=${v}`).join("&")}`;
}
export const qu5Link = (c, status) => deskLink(QU5_URL, c, status);
export const wz4Link = (c, status) => deskLink(WZ4_URL, c, status);

/** Band keys whose record gives a range, with the range as written. */
export function rangesOf(b) {
  const out = {};
  for (const [key, band] of [["hf", "HF"], ["hmD", "HM"], ["lmD", "LM"], ["lf", "LF"]]) {
    if (typeof b[key] === "string") out[band] = b[key].replace(/-/g, MINUS);
  }
  return out;
}

/**
 * How far to trust a starting point, in words: the same sentences the strip
 * simulator shows. Returns plain text; the page sets it with textContent.
 */
export function trustText(channel) {
  const a = channel.attestation || {};
  const who = [a.by, a.role].filter(Boolean).join(", ") || "a practitioner";
  switch (channel.status) {
    case "attested":
      return `Signed by ${who}, checked ${a.verified ?? ""}. A starting point to work from; the room still decides.`;
    case "expired":
      return `Signed by ${who} on ${a.verified ?? "an earlier date"}, but its shelf life has run out. ` +
        "Re-check it in a room before you work from it.";
    case "rejected": {
      const r = a.rejection || {};
      const when = r.reviewed ? ` on ${r.reviewed}` : "";
      const why = r.reason ? `: ${r.reason}` : ".";
      return `${r.by || "A practitioner"} turned these values down${when}${why} ` +
        "They are loaded so you can hear what was tried. Don’t work from them.";
    }
    default:
      return `${a.source === "model" ? `A model${a.model ? ` (${a.model})` : ""} proposed these values.` : "These values are proposed."} ` +
        "No practitioner has checked them at a console. Listen to it as a guess to test at soundcheck.";
  }
}

export const STATUS_LABEL = { attested: "Attested", proposed: "Proposed", expired: "Lapsed", rejected: "Rejected" };
