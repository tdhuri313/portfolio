"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useIntroPlaying } from "@/lib/useIntroPlaying";
import { paperFade } from "@/lib/motion";
import { useLayers } from "./LayerProvider";
import styles from "./LayerHint.module.css";

const SEEN_KEY = "tanvi:layer-hint-seen";
const SHOW_AFTER_MS = 1200; // let the hero settle first, counted from the end of the drafting intro
const VISIBLE_MS = 6000;

// sessionStorage can throw (private mode, blocked storage); if so, just treat the hint as seen.
function claimFirstVisit(): boolean {
  try {
    if (window.sessionStorage.getItem(SEEN_KEY)) return false;
    window.sessionStorage.setItem(SEEN_KEY, "1");
    return true;
  } catch {
    return false;
  }
}

/*
 * A one-time handwritten nudge toward the side tabs ("psst, flip on my pm brain →").
 * Desktop only, once per session, and only for visitors who haven't found the layers yet.
 * aria-hidden: the hero's inline switch already explains the layers in words.
 */
export function LayerHint() {
  const { layers, ready, toggleCount } = useLayers();
  const introPlaying = useIntroPlaying();
  const reduceMotion = useReducedMotion();
  const [top, setTop] = useState<number | null>(null);
  const [countAtMount] = useState(toggleCount); // toggles before this page loaded don't count
  const toggled = toggleCount !== countAtMount;

  // Wait for the intro and the real layer state; skip if a layer is on or the visitor already toggled.
  // The session flag is claimed only when the hint actually appears.
  useEffect(() => {
    if (introPlaying || !ready || toggled || layers.product || layers.engineering) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    const show = window.setTimeout(() => {
      if (!claimFirstVisit()) return;
      const tab = document.querySelector('[data-layer-tab="product"]');
      if (!tab) return;
      const rect = tab.getBoundingClientRect();
      setTop(rect.top + rect.height / 2); // the arrow's tip lands on the tab's middle
    }, SHOW_AFTER_MS);
    return () => window.clearTimeout(show);
  }, [introPlaying, ready, toggled, layers]);

  useEffect(() => {
    if (top === null) return;
    const hide = window.setTimeout(() => setTop(null), VISIBLE_MS);
    return () => window.clearTimeout(hide);
  }, [top]);

  // Any toggle (tab, sheet or hero switch) means the job is done.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- dismissing in response to an outside event
    if (toggled) setTop(null);
  }, [toggled]);

  // Writing is a steady hand, not a spring: text wipes in, then the arrow draws to the tab.
  const write = reduceMotion ? undefined : { duration: 0.9, ease: "easeOut" as const };
  const draw = reduceMotion ? undefined : { duration: 0.5, ease: "easeOut" as const, delay: 0.85 };

  return (
    <AnimatePresence>
      {top !== null && (
        <motion.div
          key="hint"
          className={styles.hint}
          style={{ top }}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: reduceMotion ? paperFade : { duration: 0.15 } }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeOut" } }}
        >
          <motion.span
            className={styles.note}
            initial={reduceMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)", transition: write }}
          >
            psst, flip on my pm brain →
          </motion.span>
          <svg className={styles.arrow} viewBox="0 0 64 40" fill="none">
            <motion.path
              d="M3 6c14 1 30 6 41 16 5 4 9 9 13 14m0 0-1.5-10m1.5 10-9.5-3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1, transition: draw }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
