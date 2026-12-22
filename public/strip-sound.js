/* Sound for the strip simulator (strip.html).
 *
 * The simulator (strip/, compiled to strip.js) owns the knobs. Each time they
 * move it writes the setting to #sim-body as data-setting, and the channel's
 * starting point as data-start. This file reads the two and hands them to
 * player.js, the same player the Listen page uses.
 */
import { sameEq, formatDb } from "./src/listen.js?v=400eeb8b";
import { player, notes, FLAT, startPlayer, setPath, update } from "./player.js?v=ebeb07b9";

const body = document.getElementById("sim-body");
const eq = { mine: FLAT, start: FLAT };
const read = () => {
  eq.mine = JSON.parse(body.dataset.setting);
  eq.start = JSON.parse(body.dataset.start);
};

/** The closed panel still says what is set. */
function summarise() {
  const what = { pink: "pink noise", note: `bass note ${notes[player.noteIndex].note}`, file: "your recording" }[player.source];
  document.getElementById("ls-set").textContent =
    `${what}, ${formatDb(player.volumeDb)}, loudness ${player.match ? "matched" : "not matched"}`;
}

let ready = false;
function moved() {
  if (!body.dataset.setting) return;
  read();
  if (!ready) {
    ready = true;
    startPlayer({ path: "mine", eqOf: (path) => eq[path], changed: () => !sameEq(eq.mine, eq.start), onChange: summarise });
    summarise();
    return;
  }
  // Turning a knob, resetting or picking a channel: hear the strip as it stands.
  setPath("mine");
  update();
}

new MutationObserver(moved).observe(body, { attributes: true, attributeFilter: ["data-setting"] });
moved();
