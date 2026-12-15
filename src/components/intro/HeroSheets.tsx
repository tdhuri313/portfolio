import type { CSSProperties } from "react";
import { INTRO } from "@/lib/intro";
import { cssSpring, paperSpring } from "@/lib/motion";
import styles from "./HeroSheets.module.css";

const SHEETS = ["design", "product", "engineering"] as const;

/*
 * Three blank vellum sheets that slide in behind the hero copy, then shrink into the layer
 * tabs: the paper becomes the tab. Intro only, and decorative, so hidden from assistive tech.
 */
export function HeroSheets() {
  const springs = {
    "--slide": cssSpring(paperSpring.slide),
    "--tuck": cssSpring(paperSpring.tuck),
  } as CSSProperties;

  return (
    <div className={styles.stage} style={springs} aria-hidden="true">
      {SHEETS.map((name) => (
        <div
          key={name}
          className={`${styles.sheet} ${styles[name]}`}
          style={
            {
              "--slide-delay": `${INTRO.slide[name]}ms`,
              "--tuck-delay": `${INTRO.tuck[name]}ms`,
            } as CSSProperties
          }
          data-intro-sheet={name}
          suppressHydrationWarning // the intro script may add --tuck-to before React loads
        >
          {/* the last sheet to land tells the intro script when to measure the tabs */}
          <div className={styles.slide} data-intro-aim={name === "engineering" ? "" : undefined}>
            <div className={styles.paper} />
          </div>
        </div>
      ))}
    </div>
  );
}
