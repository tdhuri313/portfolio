import type { CSSProperties } from "react";
import styles from "./MarginNote.module.css";

/*
 *   beside  in a margin column to the right of its target. Meant to sit in a 3-column row
 *           (target · reach · note, see the home hero): the arrow stretches across the
 *           middle column, so it always ends just short of the target however long its
 *           text runs. Falls back to `below` where there's no margin to write in.
 *   below   in the flow under its target, arrow pointing up at it.
 */
type Place = "beside" | "below";

type Props = {
  place?: Place;
  /** order on the page: each note waits --note-stagger longer than the one before */
  i?: number;
  /** degrees; a little tilt per note so they don't look stamped */
  tilt?: number;
  /** hide from screen readers when the same text is announced elsewhere */
  decorative?: boolean;
  className?: string;
  children: React.ReactNode;
};

/*
 * A product-layer annotation: Caveat handwriting with a marker highlight, and a
 * hand-drawn arrow at what it describes. A server component: it shows when
 * <html data-layer-product> is set and writes itself in once the sheet has landed.
 */
export function MarginNote({ place = "below", i = 0, tilt = -2, decorative = false, className = "", children }: Props) {
  const style = { "--i": i, "--tilt": `${tilt}deg` } as CSSProperties;

  return (
    <span className={`${styles.note} ${styles[place]} ${className}`} style={style} aria-hidden={decorative || undefined}>
      {place === "beside" && (
        // stretchy arrow: a fixed head plus a shaft that scales to whatever gap is left
        <span className={styles.reach} aria-hidden="true">
          <svg className={styles.head} viewBox="0 0 16 24" fill="none">
            <path d="M16 15.5c-5 0-9.5.1-13.5.3m0 0 7.5-6.3m-7.5 6.3 7 5.7" />
          </svg>
          <svg className={styles.shaft} viewBox="0 0 100 24" preserveAspectRatio="none" fill="none">
            <path d="M100 7C72 3 38 6 0 15.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </span>
      )}
      {/* short arrow pointing up-left at the target above (the `beside` fallback uses it too) */}
      <svg className={styles.arrow} viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M40 3c1 12-6 24-17 31-4 2.5-9 4.5-15 6m0 0 8.5 3.5M8 40l4.5-8" pathLength={1} />
      </svg>
      <span className={styles.ink}>
        {/* inline, so the marker highlight breaks per line */}
        <span className={styles.mark}>
          <span className="visually-hidden">product note: </span>
          {children}
        </span>
      </span>
    </span>
  );
}
