import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { GROUPS } from "../src/data.js";

const read = (p) => readFile(new URL(`../public/${p}`, import.meta.url), "utf8");

/* Every page carries the same menu, with its own entry marked as current. */
describe("page menu", () => {
  const pages = [
    ["index.html", "Channel list"],
    ["strip.html", "Strip simulator"],
    ["listen.html", "Listen"],
  ];
  for (const [file, current] of pages) {
    it(`${file} links the three pages and marks "${current}" as current`, async () => {
      const html = await read(file);
      const nav = html.match(/<nav class="pagenav" aria-label="Pages">([\s\S]*?)<\/nav>/);
      expect(nav, "page menu present").not.toBeNull();
      const links = [...nav[1].matchAll(/<a href="([^"]+)"( aria-current="page")?>([^<]+)<\/a>/g)];
      expect(links.map((l) => l[1])).toEqual(["./", "strip.html", "listen.html"]);
      const marked = links.filter((l) => l[2]);
      expect(marked).toHaveLength(1);
      expect(marked[0][3]).toBe(current);
    });
  }
});

/* The jump buttons are plain links to each group's heading, built from the
   groups on screen, so none points at a heading that is not there. */
describe("jump to a group", () => {
  it("has a labelled, initially hidden container on the channel list", async () => {
    const html = await read("index.html");
    expect(html).toMatch(/<nav class="jump" id="jump" aria-label="Jump to a group" tabindex="-1" hidden><\/nav>/);
  });

  it("links to the same heading ids the groups render", async () => {
    const js = await read("app.js");
    expect(js).toContain("href=\"#${hid}\"");
    expect(js).toContain("id=\"${hid}\"");
    expect(js).toContain("jump.hidden = !canJump");
    expect(js).toContain("href=\"#jump\"");
  });

  it("every group name makes a distinct, valid heading id", () => {
    const ids = GROUPS.map((g) => `g-${g.name.toLowerCase().replace(/[^a-z]+/g, "-")}`);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^g-[a-z]+(-[a-z]+)*$/);
  });
});
