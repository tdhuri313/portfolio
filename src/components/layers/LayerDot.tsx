import styles from "./LayerDot.module.css";

/** The non-colour on/off cue for a layer: hollow = off, filled = on. Takes its colour from the text. */
export function LayerDot({ on }: { on: boolean }) {
  return <span className={styles.dot} data-on={on} aria-hidden="true" />;
}
