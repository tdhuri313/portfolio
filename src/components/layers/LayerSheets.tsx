"use client";

import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition } from "motion/react";
import { useEffect } from "react";
import { markLanded, OPTIONAL_LAYERS, type OptionalLayer } from "@/lib/layers";
import { paperFade, paperSpring } from "@/lib/motion";
import { useLayers } from "./LayerProvider";
import styles from "./LayerSheets.module.css";

/*
 * The vellum sheets that slide over the paper when a layer is on. They stack
 * under the page content (see globals.css) so they tint the paper, not the ink:
 * every text colour keeps its contrast with both layers on. Pure decoration
 * (aria-hidden, click-through): the readable content lives in the annotations in the page.
 * Engineering mounts after product, so with both on it lies on top, like a real stack.
 */
export function LayerSheets() {
  const { layers } = useLayers();
  const reduceMotion = useReducedMotion();

  // A sheet that's leaving (or off) isn't landed: its annotations hide straight away.
  useEffect(() => {
    for (const layer of OPTIONAL_LAYERS) if (!layers[layer]) markLanded(layer, false);
  }, [layers]);

  // Enters from the right edge (where the tabs are), tipped ~3°, and settles flat as it lands.
  // Reduced motion: the sheet just fades in place.
  const off: TargetAndTransition = reduceMotion
    ? { opacity: 0, transition: paperFade }
    : { x: "104%", rotate: 3, transition: paperSpring.settle };
  const on: TargetAndTransition = reduceMotion
    ? { opacity: 1, transition: paperFade }
    : { x: 0, rotate: 0, transition: paperSpring.slide };

  // onAnimationComplete also fires when the exit finishes; only an entry counts as landing.
  const landed = (layer: OptionalLayer) => () => {
    if (document.documentElement.hasAttribute(`data-layer-${layer}`)) markLanded(layer, true);
  };

  return (
    <div className={styles.stack} aria-hidden="true">
      <AnimatePresence>
        {layers.product && (
          <motion.div
            key="product"
            className={`${styles.sheet} ${styles.product}`}
            initial={off}
            animate={on}
            exit={off}
            onAnimationComplete={landed("product")}
          >
            <span className={`${styles.label} ${styles.handLabel}`}>pm notes, in the margins</span>
          </motion.div>
        )}
        {layers.engineering && (
          <motion.div
            key="engineering"
            className={`${styles.sheet} ${styles.engineering}`}
            initial={off}
            animate={on}
            exit={off}
            onAnimationComplete={landed("engineering")}
          >
            <Blueprint />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Dashed lines on the real content edges, so the drawing matches the build. */
function Blueprint() {
  return (
    <>
      <div className={styles.frame}>
        <div className={styles.content}>
          <span className={`${styles.dimension} ${styles.gutterDim}`}>
            <span className={styles.dimLabel}>--gutter</span>
          </span>
        </div>
      </div>
      <span className={styles.label}>03 / engineering layer · redlines</span>
    </>
  );
}
