import { LAYERS_STORAGE_KEY, LAYER_PARAM } from "./layers";

/*
 * The drafting intro (homepage, once per session). The finished hero is always what the
 * server sends; the intro is CSS that only applies while <html data-intro> is set.
 */

/** When each step starts and how long it runs, in ms. Timings from the Make prototype. */
export const INTRO = {
  headline: { delay: 440, duration: 550 },
  lead: { delay: 680, duration: 550 },
  details: { delay: 900, duration: 550 },
  // sheets run for as long as paperSpring.slide takes to settle (~750ms)
  design: { delay: 850 },
  product: { delay: 1130 },
  engineering: { delay: 1440 },
  welcome: { delay: 2060, duration: 540 },
  scroll: { delay: 2190, duration: 560 },
} as const;

const SEEN_KEY = "tanvi:intro-seen";
/** Fired on window when the intro starts or ends. */
export const INTRO_CHANGE_EVENT = "tanvi:intro";
/** If the page took longer than this to arrive, show the content instead of animating it. */
const SLOW_LOAD_MS = 2500;
/** Safety net: ends the intro if its last animationend never fires. */
const MAX_INTRO_MS = 4000;

type IntroController = { start: () => void; finish: () => void };

declare global {
  interface Window {
    __intro?: IntroController;
  }
}

/*
 * Runs inline before the first paint, so it can't import anything and is kept as a string.
 * It is the only place that starts or ends the intro; React calls it through window.__intro.
 * The click listener lives here too, so "skip intro" works before hydration.
 */
export const INTRO_SCRIPT = `(function () {
  var root = document.documentElement, timer;
  function changed() { window.dispatchEvent(new Event("${INTRO_CHANGE_EVENT}")); }
  function finish() {
    if (!root.hasAttribute("data-intro")) return;
    clearTimeout(timer);
    var active = document.activeElement;
    var main = document.getElementById("main");
    // the skip button is about to disappear: hand its focus on instead of dropping it
    if (main && active && active.closest("[data-intro-skip]")) main.focus({ preventScroll: true });
    root.removeAttribute("data-intro");
    changed();
  }
  function start() {
    try {
      if (sessionStorage.getItem("${SEEN_KEY}")) return;
      sessionStorage.setItem("${SEEN_KEY}", "1");
      if (localStorage.getItem("${LAYERS_STORAGE_KEY}")) return;
    } catch (e) { return; }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (location.hash || new URLSearchParams(location.search).get("${LAYER_PARAM}")) return;
    root.setAttribute("data-intro", "playing");
    timer = setTimeout(finish, ${MAX_INTRO_MS});
    changed();
  }
  function on(type, selector) {
    document.addEventListener(type, function (event) {
      if (event.target.closest && event.target.closest(selector)) finish();
    });
  }
  on("click", "[data-intro-skip]");
  on("animationend", "[data-intro-last]");
  window.__intro = { start: start, finish: finish };
  if (location.pathname === "/") {
    if (performance.now() < ${SLOW_LOAD_MS}) start();
    // too slow: count it as seen, so it can't start over content that's already showing
    else try { sessionStorage.setItem("${SEEN_KEY}", "1"); } catch (e) {}
  }
})();`;
