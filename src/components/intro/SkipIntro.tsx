"use client";

import { useLayoutEffect } from "react";
import styles from "./SkipIntro.module.css";

/*
 * "skip intro", shown only while the intro plays. The click is handled by the inline script
 * (data-intro-skip), so it works before hydration.
 */
export function SkipIntro() {
  // Inline scripts don't run on in-app navigation, so a visitor arriving from a case study
  // starts the intro here, before paint. After a full load this does nothing: the script has
  // already marked the intro as seen.
  useLayoutEffect(() => window.__intro?.start(), []);

  return (
    <button type="button" className={styles.skip} data-intro-skip="">
      skip intro
    </button>
  );
}
