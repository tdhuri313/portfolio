"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { useLayers } from "@/components/layers/LayerProvider";
import { handwriting, paperFade } from "@/lib/motion";
import styles from "./PencilNote.module.css";

type Props = {
  /** degrees; a little tilt per note so they don't look stamped */
  tilt?: number;
  children: React.ReactNode;
};

const INSTANT = { duration: 0 };

/*
 * A handwritten aside for case studies. In MDX, put it right after the paragraph it
 * comments on, under ~10 words, 2–3 per page.
 * It writes itself once, when it scrolls into view. While a layer is on, CSS hides it
 * (so it can't collide with layer notes) and an unwritten note waits for the layers to go off.
 */
export function PencilNote({ tilt = -2, children }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const { layers, ready } = useLayers();
  const reduceMotion = useReducedMotion();
  // fully on screen and clear of the bottom fifth, so the writing happens where you're reading
  const inView = useInView(ref, { amount: "all", margin: "0px 0px -20% 0px" });

  const [written, setWritten] = useState(false);
  if (!written && inView && ready && !layers.product && !layers.engineering) setWritten(true);

  // Both modes share start and end states (so server and client markup match);
  // reduced motion just makes the writing instant and fades the note in instead.
  const write = reduceMotion
    ? { clipPath: INSTANT, opacity: paperFade }
    : { clipPath: handwriting.write, opacity: INSTANT };
  const draw = reduceMotion
    ? { strokeDashoffset: INSTANT, opacity: paperFade }
    : { strokeDashoffset: handwriting.draw, opacity: { duration: 0, delay: handwriting.draw.delay } };

  return (
    <span className={styles.anchor}>
      <span ref={ref} className={styles.note}>
        <motion.svg
          className={styles.arrow}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          initial={{ strokeDashoffset: 1, opacity: 0 }}
          animate={written ? { strokeDashoffset: 0, opacity: 1 } : undefined}
          transition={draw}
        >
          {/* same arrow as MarginNote */}
          <path d="M40 3c1 12-6 24-17 31-4 2.5-9 4.5-15 6m0 0 8.5 3.5M8 40l4.5-8" pathLength={1} />
        </motion.svg>
        <motion.span
          className={styles.ink}
          style={{ rotate: tilt }}
          initial={{ clipPath: "inset(-10% 100% -10% 0%)", opacity: 0 }}
          animate={written ? { clipPath: "inset(-10% 0% -10% 0%)", opacity: 1 } : undefined}
          transition={write}
        >
          <span className="visually-hidden">margin note: </span>
          {children}
        </motion.span>
      </span>
    </span>
  );
}
