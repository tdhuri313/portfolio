import { SectionLabel } from "@/components/ui/SectionLabel";
import styles from "./prose.module.css";

/*
 * Building blocks available inside case-study MDX.
 * Plain for now; sidebar tracking, vellum and annotations get layered on later.
 */

export function Section({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <section id={id} className={styles.section} aria-label={label}>
      <SectionLabel>{label}</SectionLabel>
      {children}
    </section>
  );
}

/** Big standalone metric. */
export function Callout({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <div className={styles.callout}>
      <p className={styles.calloutValue}>{value}</p>
      <p className={styles.calloutText}>{children}</p>
    </div>
  );
}

/** "Instead of: / I asked:" reframing block. */
export function Reframe({ insteadOf, asked }: { insteadOf: string; asked: string }) {
  return (
    <dl className={styles.reframe}>
      <dt>instead of:</dt>
      <dd>{insteadOf}</dd>
      <dt>I asked:</dt>
      <dd>{asked}</dd>
    </dl>
  );
}

/** 16:9 figure. Shows a labelled placeholder until real images exist. */
export function Figure({ alt, caption }: { alt: string; caption?: string }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.figurePlaceholder} role="img" aria-label={alt}>
        [{alt}]
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
