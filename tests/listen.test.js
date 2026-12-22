import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { allChannels, channelId } from "../src/data.js";
import { appMaths, FREQS } from "../strip/tool/js_reference.mjs";
import {
  startingPoint, nodeSpecs, responseDb, specDb, pinkLoudnessDb, matchLevels, toHz, ends,
  HPF_Q_DB, SAMPLE_RATE, describeBands, channelSlug, trustText, BANDS, toneLoudnessDb, BASS_HARMONICS,
  ceilingCurve, CEILING_DB, formatHz, qu5Link, QU5_URL, wz4Link, WZ4_URL,
  heardEq, sameEq, sweepSteps, nearestStep, formatSweep, LM_HZ, HM_HZ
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
      const g = matchLevels({ start: pinkLoudnessDb(nodeSpecs(startingPoint(c.bands))), flat: 0 });
      expect(g.start, channelId(c)).toBeLessThanOrEqual(0);
      expect(g.flat, channelId(c)).toBeLessThanOrEqual(0);
      expect(Math.min(g.start, g.flat), channelId(c)).toBeGreaterThan(-20);
    }
  });

  it("brings all three to the same loudness, even with every knob full up or full down", () => {
    for (const db of [-15, 15]) {
      const you = { hpfIn: true, lf: db, lmHz: 35, lm: db, hmHz: 15000, hm: db, hf: db };
      const loud = { mine: pinkLoudnessDb(nodeSpecs(you)), start: 1.5, flat: 0 }, g = matchLevels(loud);
      expect(Math.max(...Object.values(g))).toBe(0);
      const after = Object.keys(loud).map((k) => loud[k] + g[k]);
      for (const v of after) expect(v).toBeCloseTo(after[0], 9);
    }
  });
});

describe("listen page: your own EQ", () => {
  const s = { hpfIn: true, lf: 3, lmHz: 350, lm: -4, hmHz: 3500, hm: 3, hf: 2 };

  it("hears a band that is switched out as no band at all", () => {
    for (const b of ["lf", "lm", "hm", "hf"]) {
      expect(nodeSpecs(heardEq(s, { [b]: false }))).toEqual(nodeSpecs(s, { [b]: false }));
    }
    expect(heardEq(s)).toEqual(s);
  });

  it("knows when your EQ sounds the same as the starting point", () => {
    expect(sameEq(s, { ...s })).toBe(true);
    expect(sameEq(s, { ...s, lm: -3 })).toBe(false);
    expect(sameEq(s, { ...s, hmHz: 3150 })).toBe(false);
    expect(sameEq({ ...s, hm: 0 }, { ...s, hm: 0, hmHz: 3150 })).toBe(true);
  });

  it("sweeps in small even steps that land on every starting point and panel mark", () => {
    for (const [range, key] of [[LM_HZ, "lmHz"], [HM_HZ, "hmHz"]]) {
      const starts = allChannels().map((c) => startingPoint(c.bands)[key]), steps = sweepSteps(range, starts);
      expect(steps[0]).toBe(range.min);
      expect(steps.at(-1)).toBe(range.max);
      for (const f of starts) expect(steps[nearestStep(steps, f)]).toBe(f);
      steps.slice(1).forEach((f, i) => {
        expect(f).toBeGreaterThan(steps[i]);
        expect(Math.log2(f / steps[i])).toBeLessThan(1 / 8);
      });
      // Every step reads differently, so a turn of the control always shows.
      expect(new Set(steps.map(formatSweep)).size).toBe(steps.length);
    }
  });

  it("gives every control on the page a name, and a slider for each knob on the console", async () => {
    const html = await readFile(join(dirname(fileURLToPath(import.meta.url)), "..", "public/listen.html"), "utf8");
    for (const id of ["ls-hf-db", "ls-hm-hz", "ls-hm-db", "ls-lm-hz", "ls-lm-db", "ls-lf-db"]) {
      expect(html).toMatch(new RegExp(`<input type="range" id="${id}"`));
      expect(html).toContain(`<label for="${id}">`);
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
    expect(ids.length).toBeGreaterThan(8);
    for (const id of ids) expect(html, `#${id}`).toContain(`id="${id}"`);
  });
});

// The Listen page, the strip simulator and the channel list share one player, so
// its promises are checked once in the script and then on every page's controls.
describe("the shared sound player", () => {
  const PAGES = [["listen.html", "listen.js"], ["strip.html", "strip-sound.js"], ["index.html", "list-sound.js"]];

  it("finds every element it looks up, on every page", async () => {
    const js = await read("public/player.js");
    const ids = [...new Set([...js.matchAll(/\$\("([^"]+)"\)/g)].map((m) => m[1]))];
    expect(ids.length).toBeGreaterThan(15);
    for (const [page] of PAGES) {
      const html = await read(`public/${page}`);
      for (const id of [...ids, "ls-path-mine", "ls-path-start", "ls-path-flat"]) {
        expect(html.split(`id="${id}"`).length - 1, `${page} #${id}`).toBe(1);
      }
    }
  });

  it("makes no sound until asked, and never sends what it plays", async () => {
    const js = await read("public/player.js");
    // One place makes the audio context, and only a person's action calls it.
    expect(js).toMatch(/function ensureAudio\(\)/);
    expect(js.match(/new AudioContext/g)).toHaveLength(1);
    expect(js.match(/ensureAudio\(\)/g), "the function, play() and chooseFile()").toHaveLength(3);
    for (const file of ["player.js", "eq-controls.js", "listen.js", "strip-sound.js", "list-sound.js"]) {
      const text = await read(`public/${file}`);
      if (file !== "player.js") expect(text, file).not.toMatch(/AudioContext/);
      expect(text, file).not.toMatch(/autoplay/i);
      // A chosen file is decoded in the browser, so these ask the network for nothing at all.
      expect(text, file).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|createObjectURL/);
      expect(text, file).not.toMatch(/localStorage\.setItem\("(?!eq-sop-theme)/);
    }
  });

  it("holds the output under a hard ceiling, and starts quiet on every page", async () => {
    const js = await read("public/player.js");
    expect(js).toMatch(/ceiling\.curve = ceilingCurve\(CEILING_DB\)/);
    expect(js).toMatch(/volume\.connect\(ceiling\)/);
    // No compressor: Web Audio's adds make-up gain, which turns quiet sound up.
    expect(js).not.toMatch(/createDynamicsCompressor/);
    expect(Number(/volumeDb: (-?\d+)/.exec(js)?.[1])).toBeLessThanOrEqual(-24);
    for (const [page] of PAGES) {
      // The volume slider tops out below full scale and starts low.
      const vol = /<input type="range" id="ls-vol"[^>]*>/.exec(await read(`public/${page}`))?.[0] ?? "";
      expect(Number(/max="(-?\d+)"/.exec(vol)?.[1]), page).toBeLessThanOrEqual(-6);
      expect(Number(/value="(-?\d+)"/.exec(vol)?.[1]), page).toBeLessThanOrEqual(-24);
      expect(await read(`public/${page}`), page).toMatch(/class="ls-safety"/);
    }
  });

  it("gives Listen and the channel list the same EQ controls, with the same limits", async () => {
    const js = await read("public/eq-controls.js");
    const ids = [...new Set([...js.matchAll(/\$\("([^"]+)"\)/g)].map((m) => m[1]))];
    const bands = ["hpf", "hf", "hm", "lm", "lf"].flatMap((b) => [`ls-b-${b}`, `ls-in-${b}`, `ls-d-${b}`]);
    const sliders = ["ls-hf-db", "ls-hm-hz", "ls-hm-db", "ls-lm-hz", "ls-lm-db", "ls-lf-db"];
    const pages = [await read("public/listen.html"), await read("public/index.html")];
    for (const html of pages) {
      for (const id of [...ids, ...bands, ...sliders]) expect(html.split(`id="${id}"`).length - 1, `#${id}`).toBe(1);
      for (const id of sliders.filter((x) => x.endsWith("-db"))) {
        expect(html, id).toMatch(new RegExp(`id="${id}" min="-15" max="15" step="1"`));
      }
    }
  });

  it("gives every card a button for the panel, and follows the cards as they change", async () => {
    const app = await read("public/app.js"), js = await read("public/list-sound.js"), html = await read("public/index.html");
    expect(app).toMatch(/data-hear="\$\{esc\(id\)\}" aria-expanded="false" aria-controls="list-sound"/);
    expect(app.match(/dispatchEvent\(new CustomEvent\("cards"\)\)/g), "after drawing, and after opening or closing one").toHaveLength(2);
    expect(js).toContain('addEventListener("cards"');
    const ids = [...js.matchAll(/\$\("([^"]+)"\)/g)].map((m) => m[1]);
    for (const id of ids) expect(html, `#${id}`).toContain(`id="${id}"`);
    // It waits out of sight, outside the list app.js rewrites.
    expect(html).toMatch(/<div id="list-sound-home" hidden>/);
    expect(html.indexOf('id="list-sound-home"')).toBeGreaterThan(html.indexOf('id="list"'));
  });

  it("gets the simulator's setting from the compiled strip", async () => {
    for (const file of ["strip/web/main.dart", "public/strip.js"]) {
      const text = await read(file);
      expect(text, `${file} publishes the setting; run sh strip/build.sh if strip.js lacks it`).toContain("data-setting");
      expect(text, file).toContain("data-start");
    }
    expect(await read("public/strip-sound.js")).toContain('attributeFilter: ["data-setting"]');
  });
});

/* Each simulator refuses a whole link if one value is unknown or out of range,
   so every channel has to stay inside the limits it documents. */
describe.each([["Qu-5", qu5Link, QU5_URL], ["MixWizard WZ4", wz4Link, WZ4_URL]])("the link to the %s simulator", (_, link, home) => {
  const read = (c, status = "attested") => {
    const url = new URL(link(c, status));
    return { url, q: Object.fromEntries(new URLSearchParams(url.hash.slice(1))) };
  };

  it("stays on this account's own site, with every value after the #", () => {
    for (const c of allChannels()) {
      const { url } = read(c);
      expect(url.origin + url.pathname).toBe(home);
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
