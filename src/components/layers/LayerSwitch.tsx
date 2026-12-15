"use client";

import { Fragment } from "react";
import { OPTIONAL_LAYERS } from "@/lib/layers";
import { LayerDot } from "./LayerDot";
import { useLayers } from "./LayerProvider";
import styles from "./LayerSwitch.module.css";

// The hero speaks in whole words; the side tabs use the shorter "+ pm notes" / "+ dev specs".
const WORDS = { product: "product", engineering: "engineering" } as const;

/** Inline version of the layer tabs for the hero: same state, so flipping one flips the other. */
export function LayerSwitch() {
  const { layers, toggle } = useLayers();

  return (
    <div className={styles.switch}>
      <span id="layer-switch-label" className={styles.label}>
        view this site through:
      </span>
      <div className={styles.options} role="group" aria-labelledby="layer-switch-label">
        <span className={styles.option} data-on="true">
          <LayerDot on />
          design
          <span className="visually-hidden"> (always on)</span>
        </span>
        {OPTIONAL_LAYERS.map((layer) => (
          <Fragment key={layer}>
            <span className={styles.sep} aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              className={styles.option}
              data-on={layers[layer]}
              aria-pressed={layers[layer]}
              onClick={() => toggle(layer)}
            >
              <LayerDot on={layers[layer]} />
              {WORDS[layer]}
            </button>
          </Fragment>
        ))}
        <span className={styles.end} aria-hidden="true">
          .
        </span>
      </div>
    </div>
  );
}
