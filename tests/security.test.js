import { describe, it, expect } from "vitest";
import { readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");
const read = (p) => readFile(join(PUBLIC, p), "utf8");
// Every page in public/, so a new page is held to the policy without anyone remembering to add it here.
const pages = (await readdir(PUBLIC)).filter((f) => f.endsWith(".html"));

const policyOf = (html) => {
  const csp = /<meta http-equiv="Content-Security-Policy" content="([^"]+)">/.exec(html)?.[1];
  if (!csp) return null;
  return Object.fromEntries(csp.split(";").map((r) => r.trim()).filter(Boolean).map((r) => {
    const [k, ...v] = r.split(/\s+/);
    return [k, v.join(" ")];
  }));
};

describe("every page keeps a strict content security policy", () => {
  it("finds the pages", () => {
    expect(pages).toEqual(expect.arrayContaining(["index.html", "strip.html", "listen.html"]));
  });

  for (const page of pages) {
    describe(page, () => {
      it("starts from nothing and allows only this site", async () => {
        const rules = policyOf(await read(page));
        expect(rules, "a Content-Security-Policy meta tag").not.toBeNull();
        expect(rules["default-src"]).toBe("'none'");
        expect(rules["script-src"]).toBe("'self'");
        expect(rules["style-src"]).toBe("'self'");
        expect(rules["base-uri"]).toBe("'none'");
        expect(rules["form-action"]).toBe("'none'");
        expect("upgrade-insecure-requests" in rules).toBe(true);
        for (const [k, v] of Object.entries(rules)) {
          expect(v, k).not.toMatch(/unsafe|\*|https?:|blob:|ws:/);
        }
      });

      it("sends no referrer", async () => {
        expect(await read(page)).toMatch(/<meta name="referrer" content="no-referrer">/);
      });

      it("has no inline script, style or event handler for the policy to block", async () => {
        const html = await read(page);
        expect(html).not.toMatch(/<script(?![^>]*\bsrc=)[^>]*>/);
        expect(html).not.toMatch(/<style\b/);
        expect(html).not.toMatch(/\sstyle="/);
        expect(html).not.toMatch(/\son[a-z]+="/);
        expect(html).not.toMatch(/javascript:/i);
      });

      it("loads nothing from another site", async () => {
        const html = await read(page);
        const loads = [...html.matchAll(/<(?:script|link|img|iframe|source)\b[^>]*\b(?:src|href)="(https?:)?\/\/[^"]+"/g)]
          .filter((m) => !/<a\b/.test(m[0]));
        expect(loads.map((m) => m[0])).toEqual([]);
      });
    });
  }
});

describe("scripts keep to what the policy allows", () => {
  const scripts = ["app.js", "listen.js", "player.js", "eq-controls.js", "strip-sound.js", "list-sound.js", "theme.js", "strip.js"];
  for (const file of scripts) {
    it(`${file} sets no style attributes and builds no code from text`, async () => {
      const js = await read(file);
      // Style attributes (in markup or via setAttribute) are blocked; the style object is allowed.
      expect(js, "style attribute in markup").not.toMatch(/\sstyle=["'\\]/);
      expect(js, "setAttribute style").not.toMatch(/setAttribute\(\s*["']style["']/);
      expect(js).not.toMatch(/\beval\s*\(|new Function\s*\(|\.cssText\s*=/);
    });
  }
});

describe("security.txt", () => {
  it("says how to report a problem privately, and has not run out", async () => {
    const txt = await read(".well-known/security.txt");
    expect(txt).toMatch(/^Contact: https:\/\/github\.com\/davidpetry-cloud\/live-sound-eq-sop\/security\/advisories\/new$/m);
    expect(txt).not.toMatch(/mailto:|@/);
    const expires = /^Expires: (.+)$/m.exec(txt)?.[1];
    expect(expires, "an Expires line").toBeTruthy();
    expect(new Date(expires).getTime(), "Expires is a date in the future; renew security.txt").toBeGreaterThan(Date.now());
    expect(txt).toMatch(/^Canonical: https:\/\//m);
  });

  // The upload step leaves out names that start with a dot unless told otherwise,
  // so without this setting the file is in the repository but not on the site.
  it.runIf(existsSync(join(PUBLIC, ".well-known", "security.txt")))("is published: the Pages upload includes hidden files", async () => {
    const yml = await readFile(join(ROOT, ".github", "workflows", "pages.yml"), "utf8");
    const uploads = yml.split(/^\s*- /m).filter((step) => /^\s*uses:\s*actions\/upload-pages-artifact@/m.test(step));
    expect(uploads, "one Pages upload step").toHaveLength(1);
    expect(uploads[0], "include-hidden-files: true on the upload step").toMatch(/^\s*include-hidden-files:\s*true\s*$/m);
  });

  it("is the only hidden file in public, so nothing else is published by accident", async () => {
    const hidden = (await readdir(PUBLIC, { recursive: true, withFileTypes: true }))
      .filter((f) => f.isFile())
      .map((f) => relative(PUBLIC, join(f.parentPath, f.name)).split(sep).join("/"))
      // macOS adds .DS_Store to folders; .gitignore keeps it out of the repository, so it can't be published.
      .filter((f) => /(^|\/)\./.test(f) && !f.endsWith("/.DS_Store") && f !== ".DS_Store");
    expect(hidden).toEqual([".well-known/security.txt"]);
  });
});

describe("workflows run with least privilege", () => {
  const WORKFLOWS = join(ROOT, ".github", "workflows");
  it("every workflow declares its permissions at the top, and none can write to the repository contents", async () => {
    const files = (await readdir(WORKFLOWS)).filter((f) => /\.ya?ml$/.test(f));
    expect(files.length, "at least one workflow").toBeGreaterThan(0);
    for (const f of files) {
      const yml = await readFile(join(WORKFLOWS, f), "utf8");
      const top = /^permissions:\n((?:[ \t]+.*\n?)+)/m.exec(yml)?.[1];
      expect(top, `${f}: a top-level permissions block`).toBeTruthy();
      expect(top, `${f}: contents is read-only`).toMatch(/^\s+contents:\s*read\s*$/m);
      expect(top, `${f}: no write access to repository contents`).not.toMatch(/contents:\s*write/);
    }
  });
});
