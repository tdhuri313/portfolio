import type { CSSProperties } from "react";
import styles from "./InkNote.module.css";

const ARROWS = {
  right: "M3 13c9-3 18-3 30-1m0 0-8-7m8 7-9 6",
  down: "M17 2c-3 7-3 13-1 20m0 0-8-7m8 7 7-8",
} as const;

type Props = {
  arrow: keyof typeof ARROWS;
  timing: { delay: number; duration: number };
  /** the note that finishes last ends the intro */
  last?: boolean;
  className?: string;
  children: string;
};

/*
 * A handwritten hero note that writes itself during the intro, then draws its arrow.
 * Decorative (aria-hidden): the page's headings and nav already say where things are.
 */
export function InkNote({ arrow, timing, last = false, className = "", children }: Props) {
  const style = { "--delay": `${timing.delay}ms`, "--write": `${timing.duration}ms` } as CSSProperties;

  return (
    <span className={`${styles.note} ${className}`} style={style} aria-hidden="true">
      <span className={styles.text}>{children}</span>
      <svg className={styles.arrow} viewBox="0 0 36 24" fill="none" data-intro-last={last ? "" : undefined}>
        <path d={ARROWS[arrow]} pathLength={1} />
      </svg>
    </span>
  );
}
