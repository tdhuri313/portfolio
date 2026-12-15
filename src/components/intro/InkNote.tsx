import type { CSSProperties } from "react";
import styles from "./InkNote.module.css";

type Props = {
  timing: { delay: number; duration: number };
  className?: string;
  children: string;
};

/*
 * The handwritten hero note: it writes itself at the end of the intro, then draws its arrow.
 * That arrow is the intro's last animation, so it also ends it (data-intro-last).
 * Decorative (aria-hidden): the page's headings and nav already say where things are.
 */
export function InkNote({ timing, className = "", children }: Props) {
  const style = { "--delay": `${timing.delay}ms`, "--write": `${timing.duration}ms` } as CSSProperties;

  return (
    <span className={`${styles.note} ${className}`} style={style} aria-hidden="true">
      <span className={styles.text}>{children}</span>
      <svg className={styles.arrow} viewBox="0 0 36 24" fill="none" data-intro-last="">
        <path d="M17 2c-3 7-3 13-1 20m0 0-8-7m8 7 7-8" pathLength={1} />
      </svg>
    </span>
  );
}
