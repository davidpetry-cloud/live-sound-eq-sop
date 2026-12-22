import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { allChannels, channelId } from "../src/data.js";
import { appMaths, FREQS } from "../strip/tool/js_reference.mjs";
import {
  startingPoint, nodeSpecs, responseDb, specDb, pinkLoudnessDb, matchGains, toHz, ends,
  HPF_Q_DB, SAMPLE_RATE, describeBands, channelSlug, trustText, BANDS, toneLoudnessDb, BASS_HARMONICS,
  ceilingCurve, CEILING_DB, formatHz, qu5Link, QU5_URL
} from "../src/listen.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFile(join(ROOT, p), "utf8");

/* A record's gains at one end of their ranges, as numbers, for app.js. */
const at = (b, i) => ({ ...b, lf: ends(b.lf)[i], lmD: ends(b.lmD)[i], hmD: ends(b.hmD)[i], hf: ends(b.hf)[i] });

describe("listen page: what you hear is the curve on the card", () => {
  const { responseOf, FS } = appMaths();

  it("runs at the rate the cards' curves are drawn at", () => {
    expect(SAMPLE_RATE).toBe(FS);
  });

  it("matches app.js within 0.01 dB for every channel, both ends of every range", () => {
    let compared = 0;
    for (const c of allChannels()) {
      for (const end of [0, 1]) {
        const card = responseOf(at(c.bands, end));
        const specs = nodeSpecs(startingPoint(c.bands, end));
        for (const f of FREQS) {
          expect(Math.abs(responseDb(specs, f) - card(f)), `${channelId(c)} end ${end} at ${f.toFixed(1)} Hz`).toBeLessThan(0.01);
          compared++;
        }
      }
    }
    expect(compared).toBeGreaterThan(5000);
  });

  it("passes the highpass Q in dB, as Web Audio wants it", () => {
    expect(HPF_Q_DB).toBeCloseTo(-3.0103, 3);
    // Butterworth: 3 dB down at the corner, 12 dB/octave below it.
    const hpf = { type: "highpass", frequency: 80, Q: HPF_Q_DB, gain: 0 };
    expect(specDb(hpf, 80)).toBeCloseTo(-3.01, 1);
    expect(specDb(hpf, 20) - specDb(hpf, 40)).toBeCloseTo(-12, 0);
  });

  it("leaves out bands that are flat or switched out for listening", () => {
    const s = startingPoint({ hpf: "IN", lf: 3, lmF: "350 Hz", lmD: -4, hmF: "0 dB", hmD: 5, hf: 0 });
    expect(nodeSpecs(s).map((n) => n.band)).toEqual(["hpf", "lf", "lm"]);
    expect(nodeSpecs(s, { lm: false }).map((n) => n.band)).toEqual(["hpf", "lf"]);
    expect(nodeSpecs(s, { hpf: false, lf: false, lm: false })).toEqual([]);
  });

  it("reads records the way the cards and the simulator do", () => {
    expect(toHz("3.5 kHz")).toBe(3500);
    expect(toHz("park 15k")).toBe(15000);
    expect(toHz("0 dB")).toBeNull();
    expect(ends("−2 dB to +2 dB")).toEqual([-2, 2]);
    // A range starts at its low end, like the channel cards' starting curve.
    expect(startingPoint({ hpf: "OUT", lf: "−2 dB to +2 dB", lmF: "0 dB", lmD: 0, hmF: "0 dB", hmD: 0, hf: 0 }).lf).toBe(-2);
  });
});

describe("listen page: a fair, safe A/B", () => {
  it("measures flat as flat", () => {
    expect(pinkLoudnessDb([])).toBeCloseTo(0, 6);
  });

  it("hears a broad boost as louder and a cut as quieter", () => {
    const boost = nodeSpecs(startingPoint({ hpf: "OUT", lf: 6, lmF: "0 dB", lmD: 0, hmF: "0 dB", hmD: 0, hf: 6 }));
    const cut = nodeSpecs(startingPoint({ hpf: "OUT", lf: -6, lmF: "0 dB", lmD: 0, hmF: "0 dB", hmD: 0, hf: -6 }));
    expect(pinkLoudnessDb(boost)).toBeGreaterThan(0.5);
    expect(pinkLoudnessDb(cut)).toBeLessThan(-0.5);
  });

  it("measures a bass note by its harmonics", () => {
    const flat = nodeSpecs(startingPoint({ hpf: "OUT", lf: 0, lmF: "0 dB", lmD: 0, hmF: "0 dB", hmD: 0, hf: 0 }));
    const hpf = nodeSpecs(startingPoint({ hpf: "IN", lf: 0, lmF: "0 dB", lmD: 0, hmF: "0 dB", hmD: 0, hf: 0 }));
    expect(toneLoudnessDb(flat, 41.2)).toBeCloseTo(0, 6);
    // Low E (41.2 Hz) loses its fundamental to the HPF; A at 110 Hz barely notices.
    expect(toneLoudnessDb(hpf, 41.2)).toBeLessThan(-3);
    expect(toneLoudnessDb(hpf, 110)).toBeGreaterThan(-1);
    expect(BASS_HARMONICS[0]).toBe(1);
  });

  it("never lets the ceiling pass more than −1 dBFS, and leaves quieter sound alone", () => {
    const curve = ceilingCurve();
    const limit = 10 ** (CEILING_DB / 20);
    expect(CEILING_DB).toBe(-1);
    expect(Math.max(...curve.map(Math.abs))).toBeLessThanOrEqual(limit + 1e-7);
    const mid = (curve.length - 1) / 2;
    expect(curve[mid]).toBeCloseTo(0, 6);
    expect(curve[Math.round(mid * 1.5)]).toBeCloseTo(0.5, 6);
  });

  it("only ever turns a path down, never up", () => {
    for (const c of allChannels()) {
      const g = matchGains(pinkLoudnessDb(nodeSpecs(startingPoint(c.bands))));
      expect(g.eqDb, channelId(c)).toBeLessThanOrEqual(0);
      expect(g.flatDb, channelId(c)).toBeLessThanOrEqual(0);
      expect(Math.min(g.eqDb, g.flatDb), channelId(c)).toBeGreaterThan(-20);
    }
  });
});

describe("listen page: words", () => {
  it("describes every band, top to bottom of the strip", () => {
    const words = describeBands(startingPoint({ hpf: "IN", lf: 3, lmF: "350 Hz", lmD: -4, hmF: "3.5 kHz", hmD: 3, hf: 0 }));
    expect(Object.keys(words)).toEqual(BANDS);
    expect(words).toEqual({ hpf: "In, 80 Hz", hf: "Flat", hm: "+3 dB at 3.5 kHz", lm: "−4 dB at 350 Hz", lf: "+3 dB shelf at 80 Hz" });
  });

  it("rounds frequencies the way the console marks them", () => {
    expect(formatHz(350)).toBe("350 Hz");
    expect(formatHz(3530)).toBe("3.5 kHz");
    expect(formatHz(12000)).toBe("12 kHz");
    expect(formatHz(14600)).toBe("15 kHz");
  });

  it("gives every channel a distinct address", () => {
    const slugs = allChannels().map(channelSlug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("never lets a model record read as signed", () => {
    const words = trustText({ status: "proposed", attestation: { source: "model", model: "Claude (Anthropic)", by: "Someone" } });
    expect(words).toMatch(/^A model \(Claude \(Anthropic\)\) proposed/);
    expect(words).not.toMatch(/Signed/);
  });
});

describe("listen page: the page itself", () => {
  it("keeps a strict content security policy", async () => {
    const html = await read("public/listen.html");
    const csp = /<meta http-equiv="Content-Security-Policy" content="([^"]+)">/.exec(html)?.[1];
    expect(csp, "CSP meta tag").toBeTruthy();
    const rules = Object.fromEntries(csp.split(";").map((r) => r.trim()).filter(Boolean).map((r) => {
      const [k, ...v] = r.split(/\s+/);
      return [k, v.join(" ")];
    }));
    expect(rules["default-src"]).toBe("'none'");
    expect(rules["base-uri"]).toBe("'none'");
    expect(rules["form-action"]).toBe("'none'");
    expect("upgrade-insecure-requests" in rules).toBe(true);
    for (const [k, v] of Object.entries(rules)) {
      expect(v, k).not.toMatch(/unsafe|\*|https?:|blob:/);
    }
    expect(html).toMatch(/<meta name="referrer" content="no-referrer">/);
  });

  it("has no inline script, style or event handler for the policy to block", async () => {
    const html = await read("public/listen.html");
    expect(html).not.toMatch(/<script(?![^>]*\bsrc=)[^>]*>/);
    expect(html).not.toMatch(/<style\b/);
    expect(html).not.toMatch(/\sstyle="/);
    expect(html).not.toMatch(/\son[a-z]+="/);
  });

  it("finds every element the script looks up", async () => {
    const html = await read("public/listen.html");
    const js = await read("public/listen.js");
    const ids = [...js.matchAll(/\$\("([^"]+)"\)/g)].map((m) => m[1]);
    expect(ids.length).toBeGreaterThan(15);
    for (const id of ids) expect(html, `#${id}`).toContain(`id="${id}"`);
  });

  it("makes no sound until asked, and never sends what it plays", async () => {
    const js = await read("public/listen.js");
    // One place makes the audio context, and only a person's action calls it.
    expect(js).toMatch(/function ensureAudio\(\)/);
    expect(js.match(/new AudioContext/g)).toHaveLength(1);
    expect(js).not.toMatch(/autoplay/i);
    // The channel data is part of the site's code and a chosen file is decoded
    // in the browser, so the page asks the network for nothing at all.
    expect(js).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|createObjectURL/);
    expect(js).not.toMatch(/localStorage\.setItem\("(?!eq-sop-theme)/);
  });

  it("holds the output under a hard ceiling", async () => {
    const js = await read("public/listen.js");
    expect(js).toMatch(/ceiling\.curve = ceilingCurve\(CEILING_DB\)/);
    expect(js).toMatch(/volume\.connect\(ceiling\)/);
    // No compressor: Web Audio's adds make-up gain, which turns quiet sound up.
    expect(js).not.toMatch(/createDynamicsCompressor/);
    // The volume slider tops out below full scale and starts low.
    const html = await read("public/listen.html");
    const vol = /<input type="range" id="ls-vol"[^>]*>/.exec(html)?.[0] ?? "";
    expect(Number(/max="(-?\d+)"/.exec(vol)?.[1])).toBeLessThanOrEqual(-6);
    expect(Number(/value="(-?\d+)"/.exec(vol)?.[1])).toBeLessThanOrEqual(-24);
  });
});

/* The simulator refuses a whole link if one value is unknown or out of range,
   so every channel has to stay inside the limits it documents. */
describe("the link to the Qu-5 simulator", () => {
  const read = (c, status = "attested") => {
    const url = new URL(qu5Link(c, status));
    return { url, q: Object.fromEntries(new URLSearchParams(url.hash.slice(1))) };
  };

  it("stays on this account's own site, with every value after the #", () => {
    for (const c of allChannels()) {
      const { url } = read(c);
      expect(url.origin + url.pathname).toBe(QU5_URL);
      expect(url.search).toBe("");
      expect(url.hash.length).toBeLessThanOrEqual(200);
    }
  });

  it("carries each channel's own starting point, inside the simulator's limits", () => {
    for (const c of allChannels()) {
      const { q } = read(c), s = startingPoint(c.bands);
      expect(Object.keys(q)).toEqual(["sop", "st", "hpf", "lf", "lmf", "lm", "hmf", "hm", "hf"]);
      expect(q.sop).toBe(channelSlug(c));
      expect(q.hpf).toBe(c.bands.hpf.toLowerCase());
      expect([+q.lf, +q.lmf, +q.lm, +q.hmf, +q.hm, +q.hf]).toEqual([s.lf, s.lmHz, s.lm, s.hmHz, s.hm, s.hf]);
      for (const k of ["lf", "lmf", "lm", "hmf", "hm", "hf"]) expect(q[k], `${q.sop} ${k}`).toMatch(/^-?\d{1,5}(\.\d{1,2})?$/);
      for (const k of ["lf", "lm", "hm", "hf"]) expect(Math.abs(+q[k])).toBeLessThanOrEqual(15);
    }
  });

  it("carries the channel's status, so an unverified one says so there too", () => {
    for (const st of ["attested", "proposed", "expired", "rejected"]) expect(read(allChannels()[0], st).q.st).toBe(st);
  });

  it("gives every channel its own ID", () => {
    expect(new Set(allChannels().map(channelSlug)).size).toBe(allChannels().length);
  });
});
