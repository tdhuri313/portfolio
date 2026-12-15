"use client";

import { useSyncExternalStore } from "react";
import { INTRO_CHANGE_EVENT } from "./intro";

function subscribe(onChange: () => void) {
  window.addEventListener(INTRO_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(INTRO_CHANGE_EVENT, onChange);
}

/** True while the intro plays, and during hydration, before we can tell. Anything that waits for the intro reads this. */
export function useIntroPlaying(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.hasAttribute("data-intro"),
    () => true,
  );
}
