import Link from "next/link";
import styles from "./Wordmark.module.css";

// The drafting intro draws this ellipse (see the CSS); otherwise it's static.
export function Wordmark() {
  return (
    <Link href="/" className={styles.link} aria-label="tanvi dhuri — home">
      <span className={styles.mark}>
        <span className={styles.name}>tanvi</span>
        <svg
          className={styles.ellipse}
          viewBox="0 0 120 61"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            className={styles.stroke}
            pathLength={1}
            d="M103 18C91 5 67 3 42 10 19 16 5 28 9 40c5 15 29 16 55 11 26-5 48-20 45-33-2-7-12-11-24-12M18 47c14 8 40 8 65-3"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={styles.caption} aria-hidden="true">
        a maker&rsquo;s mark
      </span>
    </Link>
  );
}
