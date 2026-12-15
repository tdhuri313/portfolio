"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./Redline.module.css";

type Props = {
  /** y = a vertical bracket (measures height), x = horizontal (measures width) */
  axis?: "x" | "y";
  /** what's being measured, e.g. "padding-top" */
  property: string;
  /** where the value comes from, e.g. "--space-8" */
  token: string;
  /** where the label sits. For a y bracket, above/below hang off its top/bottom end */
  label?: "right" | "left" | "above" | "below";
  /** draw order on the page, like MarginNote's */
  i?: number;
  /** positions and sizes the bracket. Size it with the same token the layout uses */
  className?: string;
  /** e.g. to hide the label where there is no room for it (the bracket stays) */
  labelClassName?: string;
};

const formatPx = (px: number) => `${Math.round(px * 10) / 10}px`;

/*
 * An engineering-layer dimension line. The bracket is sized by the same CSS
 * the layout uses, then measures itself, so the px in the label is what the
 * browser actually rendered (it updates on resize and zoom). Decorative: aria-hidden.
 */
export function Redline({ axis = "y", property, token, label = "right", i = 0, className = "", labelClassName = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [px, setPx] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Fires when the layer turns on (display: none → block) and whenever the size changes.
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize[0];
      const size = axis === "y" ? box.blockSize : box.inlineSize;
      if (size > 0) setPx(size);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [axis]);

  return (
    <span
      ref={ref}
      className={`${styles.redline} ${styles[axis]} ${className}`}
      style={{ "--i": i } as CSSProperties}
      aria-hidden="true"
    >
      <span className={styles.bracket} />
      <span className={`${styles.label} ${styles[label]} ${labelClassName}`}>
        {property} <code className={styles.token}>{token}</code>
        {px !== null && <> = {formatPx(px)}</>}
      </span>
    </span>
  );
}
