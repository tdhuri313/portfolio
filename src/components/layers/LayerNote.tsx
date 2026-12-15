import type { OptionalLayer } from "@/lib/layers";
import { MarginNote } from "./MarginNote";
import styles from "./LayerNote.module.css";

type Props = {
  layer: OptionalLayer;
  /** engineering only: a token or file name shown in mono, e.g. "tokens.css" */
  token?: string;
  /** hide from screen readers when the same text is already announced elsewhere */
  decorative?: boolean;
  className?: string;
  children?: React.ReactNode;
};

/*
 * An in-flow annotation for MDX and other prose: a handwritten note under what it
 * describes (product), or a mono token + bracket (engineering).
 * For notes pinned into the margin next to a target, use <MarginNote> / <Redline> directly.
 * A server component on purpose: visibility comes from CSS reading <html data-layer-*>.
 */
export function LayerNote({ layer, token, decorative = false, className = "", children }: Props) {
  if (layer === "product") {
    return (
      <span className={styles.productBlock}>
        <MarginNote place="below" decorative={decorative} className={className}>
          {children}
        </MarginNote>
      </span>
    );
  }

  return (
    <p className={`${styles.engineering} ${className}`} aria-hidden={decorative || undefined}>
      <span className="visually-hidden">engineering note: </span>
      {/* little cherry dimension bracket: decoration */}
      <span className={styles.bracket} aria-hidden="true" />
      {token && <code className={styles.token}>{token}</code>}
      {children && <span>{children}</span>}
    </p>
  );
}
