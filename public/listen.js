/* Listen page (listen.html): a channel's starting point, through Web Audio.
 *
 * The maths lives in src/listen.js, where the test suite holds it to the
 * channel cards' curves, and the sound itself in player.js, shared with the
 * strip simulator. The controls and the curve are in eq-controls.js, shared with
 * the channel list. This file is the page: picking a channel and saying who
 * signed it. The channel data is part of the site's own code, so nothing is
 * fetched or sent.
 */
import { allChannels } from "./src/data.js?v=dd90de13";
import { resolveStatus } from "./vendor/attestation-ledger/index.js?v=cb92bb90";
import { channelLabel, channelSlug, rangesOf, trustText, STATUS_LABEL } from "./src/listen.js?v=400eeb8b";
import { loadChannel, startControls } from "./eq-controls.js?v=67892e0b";

const $ = (id) => document.getElementById(id);

/* ---------- State ---------- */
const channels = allChannels().map((c) => ({ ...c, status: resolveStatus(c), slug: channelSlug(c) }));

/* ---------- The channel ---------- */
function renderTrust(c) {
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

function selectChannel(slug, { push = true } = {}) {
  const c = channels.find((x) => x.slug === slug) ?? channels[0];
  $("ls-channel").value = c.slug;
  if (push) history.replaceState(null, "", `${location.pathname}${location.search}#${c.slug}`);
  loadChannel(c);
  renderTrust(c);
  $("ls-strip").href = `strip.html#${c.slug}`;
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
selectChannel(decodeURIComponent(location.hash.slice(1)), { push: false });
startControls();
$("ls-body").hidden = false;
