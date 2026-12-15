import { spring } from "motion";
import type { Transition } from "motion/react";

/*
 * Spring settings for paper. Ported from the Make prototype's CSS curves:
 *   open:   540ms, cubic-bezier(.2,.8,.32,1.19)   → a quick lift with a little overshoot
 *   settle: 700ms, linear() spring peaking ~1.036 → a slower, bouncier landing
 * visualDuration + bounce keeps that "how long it looks" tuning in human terms.
 */
export const paperSpring = {
  open: { type: "spring", visualDuration: 0.54, bounce: 0.18 },
  settle: { type: "spring", visualDuration: 0.7, bounce: 0.28 },
  /* a full layer sheet crossing the page: heavier paper, so ~600ms and only a small overshoot */
  slide: { type: "spring", visualDuration: 0.6, bounce: 0.12 },
  /* a sheet shrinking into its tab: no bounce, or it would overshoot and shrink past the tab */
  tuck: { type: "spring", visualDuration: 0.3, bounce: 0 },
} satisfies Record<string, Transition>;

/**
 * A paper spring as CSS ("750ms linear(…)"), for motion that must run before React loads.
 * Same spring as the Motion one, so there's still a single source for how paper feels.
 */
export function cssSpring({ visualDuration, bounce }: { visualDuration: number; bounce: number }): string {
  return spring(visualDuration, bounce).toString();
}

/** Handwriting is a steady hand, not a spring: the words wipe in, then the arrow draws. */
export const handwriting = {
  write: { duration: 0.9, ease: "easeOut" },
  draw: { duration: 0.4, ease: "easeOut", delay: 0.8 },
} satisfies Record<string, Transition>;

/** Used instead of movement when the visitor prefers reduced motion. */
export const paperFade: Transition = { duration: 0.2, ease: "easeOut" };
