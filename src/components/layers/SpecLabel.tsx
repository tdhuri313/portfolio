import type { CSSProperties } from "react";
import styles from "./SpecLabel.module.css";

type Props = {
  stack: string;
  repo?: string;
  /** used in the repo link's screen-reader text */
  title: string;
  /** hide the stack row from screen readers when it's already announced (e.g. a card's sr-only line) */
  stackDecorative?: boolean;
  /** appear order, like MarginNote's */
  i?: number;
  className?: string;
};

/*
 * Engineering-layer spec block, like the title block on a technical drawing:
 * the real stack and the repo. Visible only while the engineering layer is on.
 */
export function SpecLabel({ stack, repo, title, stackDecorative = false, i = 0, className = "" }: Props) {
  return (
    <div className={`${styles.spec} ${className}`} style={{ "--i": i } as CSSProperties}>
      <span className={styles.tab} aria-hidden="true">
        spec
      </span>
      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt aria-hidden={stackDecorative || undefined}>stack</dt>
          <dd aria-hidden={stackDecorative || undefined}>{stack}</dd>
        </div>
        {repo && (
          <div className={styles.row}>
            <dt>repo</dt>
            <dd>
              <a href={repo} target="_blank" rel="noreferrer" className={styles.link}>
                {repo.replace(/^https:\/\/(www\.)?/, "")} <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> ({title} source on github, opens in a new tab)</span>
              </a>
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}
