"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LAYER_LABELS, OPTIONAL_LAYERS } from "@/lib/layers";
import { paperFade, paperSpring } from "@/lib/motion";
import { LayerDot } from "./LayerDot";
import { useLayers } from "./LayerProvider";
import styles from "./LayerTabs.module.css";

const HINTS = {
  design: "the page itself, always on",
  product: "key decisions and metrics, in handwritten notes",
  engineering: "tokens, stack and repo links, on a blueprint",
} as const;

/** Desktop: paper tabs on the right edge. Mobile: a floating pill + bottom sheet (CSS picks one). */
export function LayerTabs() {
  return (
    <>
      <EdgeTabs />
      <MobileLayers />
    </>
  );
}

function EdgeTabs() {
  const { layers, toggle } = useLayers();

  return (
    <div className={styles.edge} role="group" aria-label="page layers">
      <span className={`${styles.tab} ${styles.design}`} data-on="true" title={HINTS.design} data-layer-tab="design">
        <LayerDot on={true} />
        {LAYER_LABELS.design}
        <span className="visually-hidden"> layer, always on</span>
      </span>
      {OPTIONAL_LAYERS.map((layer) => (
        <button
          key={layer}
          type="button"
          className={`${styles.tab} ${styles[layer]}`}
          data-on={layers[layer]}
          aria-pressed={layers[layer]}
          title={HINTS[layer]}
          data-layer-tab={layer} // how the pencil hint and the intro's sheets find their tab
          onClick={() => toggle(layer)}
        >
          <LayerDot on={layers[layer]} />
          {LAYER_LABELS[layer]}
          <span className="visually-hidden"> layer</span>
        </button>
      ))}
    </div>
  );
}

/*
 * Native <dialog> gives us the focus trap, Escape, inert page and focus return for free.
 * Motion only animates the paper inside it; the dialog closes once the exit finishes.
 */
function MobileLayers() {
  const { layers, toggle } = useLayers();
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const count = 1 + OPTIONAL_LAYERS.filter((layer) => layers[layer]).length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  const sheetMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: paperFade }, exit: { opacity: 0, transition: paperFade } }
    : {
        initial: { y: "100%" },
        animate: { y: 0, transition: paperSpring.open },
        exit: { y: "100%", transition: { ...paperSpring.settle, bounce: 0 } },
      };

  return (
    <div className={styles.mobile}>
      <button
        type="button"
        className={styles.pill}
        data-layer-pill="" // on mobile the intro's sheets tuck in here
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className={styles.pillStack} aria-hidden="true" />
        layers <span className={styles.pillCount}>{count}/3</span>
        <span className="visually-hidden"> on</span>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="layers-title"
        // Escape: run our exit animation instead of the browser's instant close
        onCancel={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        // a tap on the backdrop lands on the <dialog> itself, not the sheet
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      >
        <AnimatePresence onExitComplete={() => dialogRef.current?.close()}>
          {open && (
            <motion.div key="sheet" className={styles.sheet} {...sheetMotion}>
              <div className={styles.sheetHead}>
                <h2 id="layers-title" className={styles.sheetTitle}>
                  layers.
                </h2>
                <button type="button" className={styles.done} onClick={() => setOpen(false)}>
                  done
                </button>
              </div>
              <ul role="list" className={styles.rows}>
                <li className={styles.row} data-on="true">
                  <span className={`${styles.chip} ${styles.design}`} data-on="true">
                    <LayerDot on={true} />
                    {LAYER_LABELS.design}
                  </span>
                  <span className={styles.hint}>{HINTS.design}</span>
                </li>
                {OPTIONAL_LAYERS.map((layer) => (
                  <li key={layer} className={styles.row}>
                    <button
                      type="button"
                      className={`${styles.chip} ${styles[layer]}`}
                      data-on={layers[layer]}
                      aria-pressed={layers[layer]}
                      aria-describedby={`layer-hint-${layer}`}
                      onClick={() => toggle(layer)}
                    >
                      <LayerDot on={layers[layer]} />
                      {LAYER_LABELS[layer]}
                    </button>
                    <span id={`layer-hint-${layer}`} className={styles.hint}>
                      {HINTS[layer]}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </div>
  );
}
