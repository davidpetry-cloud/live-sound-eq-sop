import { GROUPS, allChannels, channelId, toHz, CONSOLE } from "./src/data.js?v=dd90de13";
import { resolveStatus, daysRemaining, STATUS, SOURCE, tally } from "./vendor/attestation-ledger/index.js?v=cb92bb90";
import { AUX_CONSOLE, BUSES, SEND_RULES, FX_OPTIONS, MONITOR_RINGOUT, BASIS } from "./src/auxes.js?v=f0d02bfb";
import { bassNotes, LOW_END_RING } from "./src/reference.js?v=11bf0e01";
import { qu5Link, wz4Link } from "./src/listen.js?v=400eeb8b";

/* ---------- Shared vocabulary: one name, one shape, one colour per state ---------- */
const ORDER = ["attested", "proposed", "expired", "rejected"];
const LABEL = { attested: "Attested", proposed: "Proposed", expired: "Lapsed", rejected: "Rejected" };
const BLURB = {
  attested: "Signed and current", proposed: "Awaiting a practitioner",
  expired: "Needs re-checking", rejected: "Reviewed and turned down"
};
const KEY = {
  attested: "Signed by a named practitioner, and inside its shelf life.",
  proposed: "Suggested by a model. No practitioner has checked it yet.",
  expired: "Signed once, but its shelf life has run out. Re-check before use.",
  rejected: "Reviewed by a practitioner and turned down. Kept, not deleted."
};
const ICON = {
  attested: '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3.2L13 5"/></svg>',
  proposed: '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.6" y="3.6" width="8.8" height="8.8" rx="1.4" transform="rotate(45 8 8)"/></svg>',
  expired: '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="8" r="5.6"/><path d="M8 4.8V8.4M8 11h.01"/></svg>',
  rejected: '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4.4 4.4l7.2 7.2M11.6 4.4l-7.2 7.2"/></svg>'
};
const CHEV = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>';
const WARN = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 18 17H2z"/><path d="M10 8v4M10 14.6h.01"/></svg>';

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/* A gain is a number, or a range written as text ("−2 dB to +2 dB"). */
const ends = v => typeof v === "number" ? [v, v]
  : (String(v).match(/[−+-]?\d+(\.\d+)?/g) || ["0"]).map(x => parseFloat(x.replace("−", "-")));
const at = (b, i) => ({ ...b, lf: ends(b.lf)[i], lmD: ends(b.lmD)[i], hmD: ends(b.hmD)[i], hf: ends(b.hf)[i] });
const isRange = b => ["lf", "lmD", "hmD", "hf"].some(k => typeof b[k] !== "number");
const db = n => typeof n !== "number" ? String(n).replace(/-/g, "−") : n > 0 ? `+${n} dB` : n === 0 ? "0 dB" : `−${Math.abs(n)} dB`;
const mark = (status, cls = "") =>
  `<span class="mark ${cls}" data-edge="${status}">${ICON[status]}${LABEL[status]}</span>`;

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
function transition(fn) {
  if (document.startViewTransition && !reduceMotion.matches) document.startViewTransition(fn);
  else fn();
}

/* ---------- EQ curve: the strip's response, drawn from the console's own filters ----------
   RBJ cookbook biquads at 96 kHz. HPF 80 Hz 12 dB/oct; shelves at 80 Hz and
   12 kHz; LM and HM peaks at Q 1.8 (all from CONSOLE in data.js). A sketch
   for reading shape at a glance; the numbers beside it are the instruction. */
const FS = 96000, W = 220, H = 64, F_LO = 20, F_HI = 20000, DB_SPAN = 16;
const xOf = f => Math.log10(f / F_LO) / Math.log10(F_HI / F_LO) * W;
const yOf = d => H / 2 - Math.max(-DB_SPAN, Math.min(DB_SPAN, d)) * (H / 2 - 3) / DB_SPAN;

function biquad(type, f0, gain = 0, Q = 0.7071) {
  const A = 10 ** (gain / 40), w0 = 2 * Math.PI * f0 / FS, c = Math.cos(w0), s = Math.sin(w0);
  const al = type === "peak" || type === "hp" ? s / (2 * Q) : s / 2 * Math.SQRT2, rA = 2 * Math.sqrt(A) * al;
  switch (type) {
    case "hp": return [[(1 + c) / 2, -(1 + c), (1 + c) / 2], [1 + al, -2 * c, 1 - al]];
    case "peak": return [[1 + al * A, -2 * c, 1 - al * A], [1 + al / A, -2 * c, 1 - al / A]];
    case "low": return [[A * ((A + 1) - (A - 1) * c + rA), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - rA)],
                        [(A + 1) + (A - 1) * c + rA, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - rA]];
    case "high": return [[A * ((A + 1) + (A - 1) * c + rA), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - rA)],
                         [(A + 1) - (A - 1) * c + rA, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - rA]];
  }
}
function magDb([b, a], f) {
  const w = 2 * Math.PI * f / FS, c1 = Math.cos(w), c2 = Math.cos(2 * w), s1 = Math.sin(w), s2 = Math.sin(2 * w);
  const nr = b[0] + b[1] * c1 + b[2] * c2, ni = b[1] * s1 + b[2] * s2;
  const dr = a[0] + a[1] * c1 + a[2] * c2, di = a[1] * s1 + a[2] * s2;
  return 10 * Math.log10((nr * nr + ni * ni) / (dr * dr + di * di));
}

function filtersFor(b) {
  const out = [];
  const lmHz = toHz(b.lmF), hmHz = toHz(b.hmF);
  if (b.hpf === "IN") out.push(biquad("hp", CONSOLE.hpfHz));
  if (b.lf) out.push(biquad("low", 80, b.lf));
  if (b.lmD && lmHz) out.push(biquad("peak", lmHz, b.lmD, 1.8));
  if (b.hmD && hmHz) out.push(biquad("peak", hmHz, b.hmD, 1.8));
  if (b.hf) out.push(biquad("high", 12000, b.hf));
  return out;
}

function responseOf(b) {
  const fl = filtersFor(b);
  return f => fl.reduce((sum, q) => sum + magDb(q, f), 0);
}
function pathOf(resp) {
  const pts = [];
  for (let i = 0; i <= 110; i++) {
    const f = F_LO * (F_HI / F_LO) ** (i / 110);
    pts.push(`${xOf(f).toFixed(1)},${yOf(resp(f)).toFixed(1)}`);
  }
  return "M" + pts.join("L");
}
/* Where a record gives a range, the solid line is the low end and the faint
   line the high end. */
function curve(raw, status) {
  const b = at(raw, 0);
  const resp = responseOf(b);
  const line = pathOf(resp);
  const alt = isRange(raw) ? `<path class="line alt" d="${pathOf(responseOf(at(raw, 1)))}"/>` : "";
  const area = `${line}L${W},${H / 2}L0,${H / 2}Z`;
  const dots = [];
  const dot = (cls, f) => dots.push(`<circle class="dot ${cls}" cx="${xOf(f).toFixed(1)}" cy="${yOf(resp(f)).toFixed(1)}" r="3.2"/>`);
  if (b.hpf === "IN") dot("hpf", CONSOLE.hpfHz);
  if (b.hf) dot("hf", 12000);
  if (b.hmD && toHz(b.hmF)) dot("hm", toHz(b.hmF));
  if (b.lmD && toHz(b.lmF)) dot("lm", toHz(b.lmF));
  if (b.lf) dot("lf", 50);
  const grid = [100, 1000, 10000].map(f => `<line class="grid" x1="${xOf(f)}" x2="${xOf(f)}" y1="4" y2="${H - 4}"/>`).join("");
  const dashed = status === "proposed" || status === "rejected" ? " dashed" : "";
  return `<svg class="curve${dashed}" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">${grid}
    <line class="zero" x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}"/>
    <path class="area" d="${area}"/>${alt}<path class="line" d="${line}"/>${dots.join("")}</svg>`;
}

/* Strip order, top to bottom of the WZ3 channel: HPF, HF, HM, LM, LF.
   Numbers are the thing read at the desk, so they get the weight; the unit
   is set smaller beside them and words like "Shelf" stay quiet. */
const num = (text, quiet = false) =>
  `<span class="num${quiet ? " quiet" : ""}">${esc(text).replace(/\s?(kHz|Hz|dB)\b/g, '<span class="u">\u2009$1</span>')}</span>`;
const word = text => `<span class="w">${text}</span>`;
/* HPF is an in/out push switch on the strip, so its state reads like one:
   lit and raised when IN, unlit and recessed when OUT. It is a reading,
   not a control, so it gets no pointer or hover. */
const sw = on => `<span class="sw ${on ? "on" : "off"}"><span class="led" aria-hidden="true"></span>${on ? "IN" : "OUT"}</span>`;
function bandCells(b) {
  const cell = (cls, lbl, top, bottom) => `<li class="band ${cls}"><span class="lbl">${lbl}</span>${top}${bottom}</li>`;
  const sweep = (cls, lbl, F, D) => D === 0 || toHz(F) == null
    ? cell(cls, lbl, word("Flat"), num("0 dB", true))
    : cell(cls, lbl, num(F), num(db(D)));
  const shelf = (cls, lbl, D) => D === 0 && typeof D === "number"
    ? cell(cls, lbl, word("Flat"), num("0 dB", true))
    : cell(cls, lbl, word("Shelf"), num(db(D)));
  return `<ul class="bands" aria-label="EQ, in strip order">
    ${b.hpf === "IN" ? cell("hpf", "HPF", sw(true), num(`${CONSOLE.hpfHz} Hz`)) : cell("hpf", "HPF", sw(false), "")}
    ${shelf("hf", "HF", b.hf)}
    ${sweep("hm", "HM", b.hmF, b.hmD)}
    ${sweep("lm", "LM", b.lmF, b.lmD)}
    ${shelf("lf", "LF", b.lf)}
  </ul>`;
}

/* ---------- Provenance: who said so, and on what grounds ----------
   Compact: each fact is one run-in line ("Attested by David Petry"), and the
   warning for anything not safe to work from is one sentence under them. */
function provenance(ch, status) {
  const a = ch.attestation;
  const row = (term, value, cls = "") => `<div><dt>${term}</dt><dd${cls ? ` class="${cls}"` : ""}>${value}</dd></div>`;
  const caution = (title, icon, text) => `<p class="caution">${icon}<span><b>${title}.</b> ${text}</span></p>`;
  if (status === STATUS.REJECTED) {
    const r = a.rejection;
    const origin = a.source === SOURCE.MODEL
      ? row("Proposed by", esc(a.model)) + row("Reasoning", esc(a.rationale))
      : row("Asserted by", esc(a.by ?? "—"));
    return `<dl>${origin}
      ${row("Rejected by", `${esc(r.by)}${r.role ? ` · ${esc(r.role)}` : ""} · ${esc(r.reviewed)}`)}
      ${row("Why", esc(r.reason))}</dl>` +
      caution("Turned down", ICON.rejected, "Kept so you can see what was tried and found wrong. Don’t work from these values.");
  }
  if (a.source === SOURCE.MODEL) {
    return `<dl>
      ${row("Proposed by", esc(a.model))}
      ${row("Ratified by", "Nobody yet", "none")}
      ${row("Reasoning", esc(a.rationale))}</dl>` +
      caution("Not verified", ICON.proposed, "No practitioner has checked these at a console. Test them at soundcheck; don’t dial them in blind.");
  }
  const left = daysRemaining(ch);
  const lapsed = status === STATUS.EXPIRED;
  return `<dl>
    ${row("Attested by", `${esc(a.by)}${a.role ? ` · ${esc(a.role)}` : ""}`)}
    ${row("Verified", `${esc(a.verified)} · ${lapsed ? `lapsed ${Math.abs(left)} days ago` : `${left} days left`}`)}
    ${row("Grounded in", esc(a.basis))}</dl>` +
    (lapsed ? caution("Lapsed", ICON.expired, "Its shelf life has run out. Re-check it in a room, then re-sign it with today’s date.") : "");
}

/* ---------- Channels view ---------- */
const state = { filter: "all", query: "", open: new Set(), allOpen: false };
const list = document.getElementById("list");
const resultEl = document.getElementById("result");
const toggleAllBtn = document.getElementById("toggleAll");
const TOTAL = allChannels().length;

/* Search in the words people say at the desk, not only the labels on the
   page: "vox", "bv", "gtr", "hat", "keys", a mic model. Every word typed
   must match (name, variant, group or cheap-mic note), and each word may
   match any of its aliases. */
const ALIASES = {
  vox: ["vocal"], vocals: ["vocal"], bv: ["backing"], bvs: ["backing"], bgv: ["backing"], bgvs: ["backing"],
  gtr: ["gtr", "guitar"], guitar: ["gtr", "guitar"], guitars: ["gtr", "guitar"],
  bd: ["kick"], kik: ["kick"], sn: ["snare"], hh: ["hi-hat", "hihat"], hat: ["hi-hat"], hats: ["hi-hat"],
  oh: ["overhead"], ohs: ["overhead"], cymbals: ["overhead"],
  keys: ["keys", "piano", "rhodes", "hammond", "synth"], keyboard: ["keys", "piano", "rhodes", "synth"],
  organ: ["hammond"], ep: ["electric piano", "rhodes"],
  horn: ["brass", "sax", "trumpet", "trombone"], horns: ["brass", "sax", "trumpet", "trombone"],
  tpt: ["trumpet"], tbn: ["trombone"], bone: ["trombone"],
  fiddle: ["fiddle", "violin"], violin: ["violin", "fiddle"],
  upright: ["upright", "double bass"], doublebass: ["double bass", "upright"],
  perc: ["perc", "conga", "cajon"], tracks: ["playback", "house music"], track: ["playback", "house music"]
};
function matches(ch, group, status) {
  if (state.filter !== "all" && status !== state.filter) return false;
  if (!state.query) return true;
  const hay = `${channelId(ch)} ${group.name} ${ch.mic?.cheap ?? ""}`.toLowerCase();
  const squashed = hay.replace(/[^a-z0-9]+/g, "");
  return state.query.split(/\s+/).every(word => {
    const alts = [word, ...(ALIASES[word] ?? [])];
    return alts.some(a => hay.includes(a) || squashed.includes(a.replace(/[^a-z0-9]+/g, "")));
  });
}

function cardHTML(ch, status, id, idx) {
  const open = state.open.has(id);
  const pid = `prov-${idx}`;
  const pad = ch.pad
    ? `<span class="pad"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h12M2 11h12"/><path d="M8 2v12"/></svg>PAD \u00b7 ${esc(ch.pad)}</span>`
    : "";
  const mic = ch.mic ? `<div class="note mic"><b>Mic · cheap option</b><p>${esc(ch.mic.cheap)}</p><p>${esc(ch.mic.note)}</p></div>` : "";
  // Anything not safe to work from says so on the closed card, in one line;
  // the details below give the full reason.
  const FLAG = {
    proposed: ["Not verified", "Test at soundcheck before you dial it in."],
    expired: ["Lapsed", "Re-check it in a room before you use it."],
    rejected: ["Turned down", "Don’t work from these values."]
  }[status];
  const flag = FLAG ? `<p class="card-flag">${ICON[status]}<span><b>${FLAG[0]}.</b> ${FLAG[1]}</span></p>` : "";
  // The same slug the simulator uses for its #channel links.
  const slug = id.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  // The button list-sound.js answers: it brings the player and the EQ controls into this card.
  const hear = `<div class="hear"><button class="try" type="button" data-hear="${esc(id)}" aria-expanded="false" aria-controls="list-sound"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3 8h3l4-3.5v11L6 12H3z"/><path d="M13.5 7.5a3.5 3.5 0 0 1 0 5M15.8 5.2a6.8 6.8 0 0 1 0 9.6"/></svg>Hear and adjust ${esc(id)}<span class="chev">${CHEV}</span></button></div>`;
  const tryIt = `<a class="try" href="strip.html#${slug}"><svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M2 11c2 0 3-4 5-4s2 2 4 2 2-4 3-4"/></svg>Try ${esc(id)} on the strip simulator</a>`;
  const tryWz4 = `<a class="try" href="${esc(wz4Link(ch, status))}"><svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="M8 8l3-3.5"/></svg>Try ${esc(id)} on the MixWizard WZ4</a>`;
  const tryQu5 = `<a class="try" href="${esc(qu5Link(ch, status))}"><svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M4 2v12M8 2v12M12 2v12M2.5 10h3M6.5 5h3M10.5 8h3"/></svg>Try ${esc(id)} on the Qu-5 simulator</a>`;
  return `<article class="card ${status}" data-edge="${status}" data-id="${esc(id)}">
    <button class="card-head" type="button" aria-expanded="${open}" aria-controls="${pid}">
      <span class="nm">${esc(ch.name)}${ch.variant ? ` <span class="var">· ${esc(ch.variant)}</span>` : ""}${pad}</span>
      <span class="head-r">${mark(status)}<span class="chev">${CHEV}</span></span>
    </button>
    <div class="strip">${curve(ch.bands, status)}${bandCells(ch.bands)}</div>
    ${flag}
    <div class="prov" id="${pid}"${open ? "" : " hidden"}>${provenance(ch, status)}${mic}${hear}<div class="tries">${tryIt}${tryWz4}${tryQu5}</div></div>
  </article>`;
}

function render() {
  let html = "", shown = 0, idx = 0;
  const groups = [];
  for (const group of GROUPS) {
    const rows = group.channels.map(ch => ({ ch, status: resolveStatus(ch) }))
      .filter(({ ch, status }) => matches(ch, group, status));
    idx += group.channels.length;
    if (!rows.length) continue;
    shown += rows.length;
    groups.push({ group, rows, hid: `g-${group.name.toLowerCase().replace(/[^a-z]+/g, "-")}` });
  }
  /* Jump buttons list only the groups on screen, so none points at nothing.
     They are plain links, so they work without script and by keyboard. */
  const canJump = groups.length > 1;
  const jump = document.getElementById("jump");
  jump.hidden = !canJump;
  jump.innerHTML = canJump
    ? `<p class="jump-h" id="jump-h">Jump to</p><ul aria-labelledby="jump-h">${groups.map(({ group, rows, hid }) =>
        `<li><a href="#${hid}">${esc(group.name)} <small>${rows.length}</small></a></li>`).join("")}</ul>`
    : "";
  for (const { group, rows, hid } of groups) {
    html += `<section class="group" aria-labelledby="${hid}"><h2 class="group-h" id="${hid}">${esc(group.name)} <small>${rows.length} ${rows.length === 1 ? "channel" : "channels"}</small></h2>`;
    html += rows.map(({ ch, status }, i) => cardHTML(ch, status, channelId(ch), `${hid}-${i}`)).join("");
    if (group.name === LOW_END_RING.appliesTo) html += bassNotesHTML();
    if (canJump) html += `<a class="to-top" href="#jump">Back to the group list</a>`;
    html += `</section>`;
  }
  if (!shown) {
    html = `<div class="empty"><p>No channel matches${state.query ? ` “${esc(state.query)}”` : ""}${state.filter !== "all" ? ` in ${LABEL[state.filter].toLowerCase()}` : ""}.</p>
      <button class="ghost" type="button" id="clearAll">Show all channels</button></div>`;
  }
  list.innerHTML = html;
  list.dispatchEvent(new CustomEvent("cards"));   // list-sound.js follows its card
  document.getElementById("clearAll")?.addEventListener("click", () => {
    state.filter = "all"; state.query = ""; document.getElementById("q").value = "";
    syncFilters(); render(); document.getElementById("q").focus();
  });
  announce(shown);
}

/* The bass note finder rides under the group it serves. Its frequencies are
   arithmetic; its procedure is a model's, so it shows its own state and
   follows the ledger filter like any other proposed record. */
function bassNotesHTML() {
  const r = LOW_END_RING, s = resolveStatus(r);
  if (state.filter !== "all" && state.filter !== s) return "";
  const rows = bassNotes(CONSOLE).map(n => `<tr${n.open ? ' class="open"' : ""}>
      <th scope="row" class="fq">${esc(n.note)}</th>
      <td class="fq hz">${num(`${n.hz} Hz`)}</td>
      <td>${esc(n.played)}${n.lmReaches ? "" : `<span class="below">Below the LM sweep — LF shelf only</span>`}</td>
    </tr>`).join("");
  const open = state.open.has(r.id);
  return `<article class="panel notes" id="${r.id}" data-edge="${s}" aria-labelledby="${r.id}-h">
    <div class="panel-top">${mark(s, "sm")}<h3 class="opt-name" id="${r.id}-h">${esc(r.name)}</h3><p class="section-sub">${esc(r.note)}</p></div>
    ${s === "attested" ? "" : `<p class="caution">${ICON[s]}<span><b>Not verified.</b> Test at soundcheck before you dial it in.</span></p>`}
    <details class="why notes-more" data-id="${r.id}"${open ? " open" : ""}>
      <summary><span>Note table and procedure <span class="sum-note">\u00b7 B0 to A2, ${BASS_ROWS} notes</span></span></summary>
      <table class="ring notes-t">
        <caption class="sr">Bass guitar notes B0 to A2, their fundamental frequency, and where each is played. Open strings are highlighted.</caption>
        <thead><tr><th scope="col">Note</th><th scope="col">Fundamental</th><th scope="col">Where it\u2019s played</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="notes-src">Equal temperament, A4 = 440 Hz. Rounded to 0.1 Hz. Open strings are highlighted.</p>
      <div class="note" data-c="lm"><b>${WARN.replace('viewBox', 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" viewBox')}One LM per strip</b><p>${esc(r.rule)}</p></div>
      <ol class="steps">${r.steps.map(t => `<li>${esc(t)}</li>`).join("")}</ol>
    </details>
    ${whoSays(r)}
  </article>`;
}
const BASS_ROWS = bassNotes(CONSOLE).length;
/* Keep the finder open or closed across re-renders (filtering, searching). */
list.addEventListener("toggle", e => {
  const d = e.target;
  if (!d.matches?.(".notes-more")) return;
  if (d.open) state.open.add(d.dataset.id); else state.open.delete(d.dataset.id);
}, true);

let announceTimer;
function announce(shown) {
  const what = state.filter === "all" ? "" : ` ${LABEL[state.filter].toLowerCase()}`;
  const text = state.query
    ? `${shown} of ${TOTAL} channels match “${state.query}”${what ? ` and are${what}` : ""}.`
    : state.filter === "all" ? `Showing all ${TOTAL} channels.` : `Showing ${shown}${what} ${shown === 1 ? "channel" : "channels"} of ${TOTAL}.`;
  clearTimeout(announceTimer);
  announceTimer = setTimeout(() => { resultEl.textContent = text; }, state.query ? 400 : 0);
}

list.addEventListener("click", e => {
  const head = e.target.closest(".card-head");
  if (!head) return;
  const card = head.closest(".card"), prov = card.querySelector(".prov");
  const open = head.getAttribute("aria-expanded") !== "true";
  head.setAttribute("aria-expanded", String(open));
  prov.hidden = !open;
  if (open) state.open.add(card.dataset.id); else state.open.delete(card.dataset.id);
  list.dispatchEvent(new CustomEvent("cards"));
});

toggleAllBtn.addEventListener("click", () => {
  state.allOpen = !state.allOpen;
  state.open = state.allOpen ? new Set([...allChannels().map(channelId), LOW_END_RING.id]) : new Set();
  toggleAllBtn.setAttribute("aria-pressed", String(state.allOpen));
  toggleAllBtn.textContent = state.allOpen ? "Close all details" : "Open all details";
  render();
});

/* The ledger is a row of compact chips that also filter. What each state
   means sits one tap away in the key below them. */
function renderFilters() {
  const c = tally(allChannels());
  const tile = (key, n, name, blurb, color, icon = "") =>
    `<button class="tile" type="button" data-f="${key}" aria-pressed="${state.filter === key}" data-c="${color}">
      <span class="t-name">${icon}${name}</span><b>${n}</b><span class="sr"> — ${blurb}</span></button>`;
  document.getElementById("filters").innerHTML =
    tile("all", TOTAL, "All", "Every channel", "all") +
    ORDER.map(k => tile(k, c[k], LABEL[k], BLURB[k], k, ICON[k])).join("");
  document.getElementById("key").innerHTML = ORDER.map(k =>
    `<div><dt data-c="${k}">${ICON[k]}${LABEL[k]}</dt><dd>${KEY[k]}</dd></div>`).join("");
}
/* Update the pressed state in place so keyboard focus stays on the tile. */
function syncFilters() {
  document.querySelectorAll("[data-f]").forEach(t => t.setAttribute("aria-pressed", String(t.dataset.f === state.filter)));
}
document.getElementById("filters").addEventListener("click", e => {
  const t = e.target.closest("[data-f]");
  if (!t) return;
  const f = t.dataset.f;
  state.filter = state.filter === f && f !== "all" ? "all" : f;
  transition(() => { syncFilters(); render(); });
});

document.getElementById("q").addEventListener("input", e => {
  state.query = e.target.value.trim().toLowerCase(); render();
});

/* ---------- Aux & effects view ---------- */
/* The basis most aux records share is shown once at the top of the view,
   so each panel's "Who says so" keeps only what is particular to it. */
function ownBasis(basis = "") {
  const own = basis.startsWith(BASIS) ? basis.slice(BASIS.length).trim() : basis.trim();
  return own ? ` ${esc(own)}` : "";
}

function whoSays(rec) {
  const a = rec.attestation, status = resolveStatus(rec);
  const body = a.source === SOURCE.MODEL
    ? `Proposed by ${esc(a.model)}. ${esc(a.rationale)} <em>Nobody has ratified it yet.</em>`
    : `${esc(a.by)}${a.role ? `, ${esc(a.role)}` : ""}, verified ${esc(a.verified)}.${ownBasis(a.basis)}`;
  return `<details class="why"><summary>${status === "proposed" ? "Why this was proposed" : "Who says so"}</summary><p>${body}</p></details>`;
}

function policyItem(p) {
  const m = p.match(/^STANDING DECISION:\s*(.*)$/s);
  return m ? `<li><span class="standing">Standing decision</span>${esc(m[1][0].toUpperCase() + m[1].slice(1))}</li>` : `<li>${esc(p)}</li>`;
}

function renderAuxPanel() {
  const fx = AUX_CONSOLE.fx;
  const buses = BUSES.map(bus => {
    const s = resolveStatus(bus);
    return `<article class="panel" data-edge="${s}">
      <div class="panel-top">${mark(s, "sm")}<p class="bus-id">${esc(bus.id.replace(/(\d)/, " $1"))}</p><h3 class="bus-role">${esc(bus.role)}</h3></div>
      <p class="tags"><span class="tag ${bus.fade}">${bus.fade === "pre" ? "Pre-fade" : "Post-fade"}</span><span class="tag">${esc(bus.feeds)}</span></p>
      <ul class="policy">${bus.policy.map(policyItem).join("")}</ul>
      ${whoSays(bus)}
    </article>`;
  }).join("");

  const rules = SEND_RULES.map(r => {
    const off = /OFF/.test(r.rule);
    const icon = off ? ICON.rejected : ICON.attested;
    return `<div class="rule">
      <div class="rule-group">${esc(r.group)}</div>
      <div class="verdict ${off ? "off" : "on"}">${icon}${esc(r.rule.split("—")[0].trim())}</div>
      <div class="rule-why">${esc(r.why)}</div>
      ${mark(resolveStatus(r), "sm")}
    </div>`;
  }).join("");

  const ring = MONITOR_RINGOUT, rs = resolveStatus(ring);
  const ringHTML = `<article class="panel" data-edge="${rs}">
    <div class="panel-top">${mark(rs, "sm")}<p class="section-sub">${esc(ring.note)}</p></div>
    <div class="note" data-c="exp"><b>${WARN.replace('viewBox', 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" viewBox')}Rule</b><p>${esc(ring.rule)}</p></div>
    <table class="ring">
      <thead><tr><th scope="col">Frequency</th><th scope="col">Band</th><th scope="col">What it is</th></tr></thead>
      <tbody>${ring.entries.map(e => `<tr><td class="fq">${esc(e.freq)}</td><td class="bd">${esc(e.band)}</td><td>${esc(e.what)}</td></tr>`).join("")}</tbody>
    </table>
    ${whoSays(ring)}
  </article>`;

  const fxCounts = tally(FX_OPTIONS);
  const opts = FX_OPTIONS.map(o => {
    const s = resolveStatus(o);
    return `<article class="panel" data-edge="${s}">
      <div class="panel-top">${mark(s, "sm")}<h3 class="opt-name">${esc(o.name)}</h3></div>
      <p class="opt-config">${esc(o.config)}</p>
      <div class="gc"><div class="gains"><b>Gains</b>${esc(o.gains)}</div><div class="costs"><b>Costs</b>${esc(o.costs)}</div></div>
      ${whoSays(o)}
    </article>`;
  }).join("");

  document.getElementById("auxPanel").innerHTML = `
    <p class="basis-note">Unless a panel says otherwise, everything here rests on ${esc(BASIS)}</p>
    <div class="alert">${WARN}<div><b>Console conflict</b>${esc(fx.conflict)}</div></div>

    <h2 class="section-h">Buses</h2>
    <p class="section-sub">What each of the six aux sends is for on this rig.</p>
    <div class="bus-grid">${buses}</div>

    <h2 class="section-h">Send rules</h2>
    <p class="section-sub">Which sources may feed the sub bus, and why.</p>
    <div class="panel rules">${rules}</div>

    <h2 class="section-h">Monitor ring-out</h2>
    <p class="section-sub">For the wedge mixes, ${ring.appliesTo.map(a => a.replace(/aux(\d)/, "Aux $1")).join(", ")}.</p>
    ${ringHTML}

    <h2 class="section-h">FX configuration</h2>
    <p class="section-sub">${fxCounts.attested} ratified by a practitioner; ${fxCounts.proposed} proposed by a model and waiting for one. Open “Why this was proposed” to see the reasoning.</p>
    <div class="opt-grid">${opts}</div>`;
}

/* ---------- View tabs (ARIA tabs pattern; the URL remembers the view) ---------- */
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(tab, { focus = false, animate = true } = {}) {
  const apply = () => tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
  animate ? transition(apply) : apply();
  if (focus) tab.focus();
  history.replaceState(null, "", tab.id === "tab-aux" ? "#aux" : location.pathname + location.search);
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", e => {
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    selectTab(tabs[(n + tabs.length) % tabs.length], { focus: true });
  });
});

/* ---------- Theme: dark unless the person chooses light ---------- */
const modeBtn = document.getElementById("mode");
const modeLabel = document.getElementById("modeLabel");
function applyMode(mode) {
  document.documentElement.setAttribute("data-mode", mode);
  const next = mode === "dark" ? "light" : "dark";
  modeLabel.textContent = `Switch to ${next}`;
  modeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
}
modeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-mode") === "dark" ? "light" : "dark";
  try { localStorage.setItem("eq-sop-theme", next); } catch (e) {}
  applyMode(next);
});

/* ---------- Start ---------- */
applyMode(document.documentElement.getAttribute("data-mode") || "dark");
renderFilters();
render();
renderAuxPanel();
if (location.hash === "#aux") selectTab(tabs[1], { animate: false });
