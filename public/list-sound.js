/* Sound in the channel list (index.html).
 *
 * One panel (#list-sound) holds the player and the EQ controls, the same ones
 * the Listen page uses. It waits in a hidden box at the end of the page and
 * moves into whichever open card asks for it, so 40-odd cards stay light and
 * two channels can never play at once. app.js owns the cards: it tells the list
 * when it has drawn or closed them, and this file follows.
 */
import { allChannels, channelId } from "./src/data.js?v=dd90de13";
import { loadChannel, yourEq, startControls } from "./eq-controls.js?v=67892e0b";
import { player, stop } from "./player.js?v=ebeb07b9";

const $ = (id) => document.getElementById(id);
const list = $("list"), panel = $("list-sound"), home = $("list-sound-home"), float = $("ls-float");
const byId = new Map(allChannels().map((c) => [channelId(c), c]));
const kept = new Map();          // your EQ for each channel you have opened, until the page closes
let active = null, started = false;

const cardOf = (id) => [...list.querySelectorAll(".card")].find((c) => c.dataset.id === id);

function open(id) {
  if (active) kept.set(active, yourEq());
  active = id;
  $("ls-title").textContent = id;
  $("ls-float-name").textContent = id;
  place(cardOf(id));
  loadChannel(byId.get(id), kept.get(id));
  if (!started) { started = true; startControls({ onTransport: renderFloat }); watch.observe($("ls-play")); }
}

function close() {
  kept.set(active, yourEq());
  active = null;
  home.append(panel);
  if (player.playing) stop();
  markButtons();
  renderFloat();
}

function place(card) {
  card.querySelector(".hear").append(panel);
  markButtons();
}

function markButtons() {
  for (const b of list.querySelectorAll("[data-hear]")) b.setAttribute("aria-expanded", String(b.dataset.hear === active));
}

/* The cards were redrawn (a search, a filter) or one was closed: follow the
   card, or stop if it has gone. */
list.addEventListener("cards", () => {
  if (!active) return;
  const card = cardOf(active);
  if (card?.querySelector(".card-head").getAttribute("aria-expanded") !== "true") close();
  else if (!card.contains(panel)) place(card);
});

list.addEventListener("click", (e) => {
  const b = e.target.closest("[data-hear]");
  if (!b) return;
  // Moving the panel out of a card above would slide this button away from
  // the finger, so the page keeps the button where it was.
  const top = b.getBoundingClientRect().top;
  if (b.dataset.hear === active) close(); else open(b.dataset.hear);
  scrollBy({ top: b.getBoundingClientRect().top - top, behavior: "instant" });
});

/* Stop is always in reach: when Play has scrolled out of sight, or the other
   tab is showing, a button floats at the bottom of the window. */
let playInView = true;
const watch = new IntersectionObserver((seen) => { playInView = seen.at(-1).isIntersecting; renderFloat(); });
function renderFloat() { float.hidden = !(active && player.playing && !playInView); }
float.addEventListener("click", () => {
  stop();
  const play = $("ls-play");
  (play.checkVisibility?.() === false ? $("auxPanel") : play).focus({ preventScroll: true });
});
