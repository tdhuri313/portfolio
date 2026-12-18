import Image from "next/image";
import { LayerNote } from "@/components/layers/LayerNote";
import { SectionLabel } from "@/components/ui/SectionLabel";
import styles from "./prose.module.css";

/*
 * Building blocks available inside case-study MDX.
 * Body stays clean and readable; vellum, rules and mono labels carry the personality.
 */

type SectionProps = {
  id: string;
  /** injected by the case-study page from frontmatter, never written in MDX */
  sections?: CaseStudySection[];
  children: React.ReactNode;
};

export function Section({ id, sections = [], children }: SectionProps) {
  const index = sections.findIndex((s) => s.id === id);
  // Pages are prerendered, so a typo between MDX and frontmatter fails the build instead of shipping.
  if (index === -1) throw new Error(`<Section id="${id}"> is missing from the frontmatter sections list`);
  const number = String(index + 1).padStart(2, "0");

  return (
    // tabIndex lets the section nav move focus here so screen readers land on the section
    <section id={id} className={styles.section} tabIndex={-1}>
      <SectionLabel>
        {number} / {sections[index].name}
      </SectionLabel>
      {children}
    </section>
  );
}

type CalloutProps = {
  value: string;
  /** product-layer note: why this number matters */
  note?: string;
  children: React.ReactNode;
};

/** Big standalone metric, measured off with a cherry hairline. */
export function Callout({ value, note, children }: CalloutProps) {
  return (
    <div className={styles.callout}>
      <p className={styles.calloutValue}>{value}</p>
      <p className={styles.calloutText}>{children}</p>
      {note && <LayerNote layer="product">{note}</LayerNote>}
    </div>
  );
}

/** "Instead of: / I asked:" reframing block. */
export function Reframe({ insteadOf, asked }: { insteadOf: string; asked: string }) {
  return (
    <dl className={styles.reframe}>
      <div className={styles.reframeItem}>
        <dt>Instead of:</dt>
        <dd>{insteadOf}</dd>
      </div>
      <div className={styles.reframeItem}>
        <dt>I asked:</dt>
        <dd>{asked}</dd>
      </div>
    </dl>
  );
}

type TableProps = {
  /** names the table for screen readers */
  label: string;
  head: string[];
  /** the first cell of each row is its header */
  rows: string[][];
};

/** Small data table. A component because MDX has no pipe tables without remark-gfm. */
export function Table({ label, head, rows }: TableProps) {
  return (
    // focusable so keyboard users can scroll it sideways on narrow screens
    <div className={styles.tableWrap} role="region" aria-label={label} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {cells.map((cell, i) => (
                <td key={head[i + 1]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type FigureProps = {
  alt: string;
  /** image path under /public; shows a labelled placeholder sheet until real images exist */
  src?: string;
  caption?: string;
  /** the hero loads eagerly; every other figure is lazy */
  preload?: boolean;
};

/** 16:9 figure on a vellum sheet. Numbered "fig. 0N" by a CSS counter on the page. */
export function Figure({ alt, src, caption, preload = false }: FigureProps) {
  return (
    <figure className={styles.figure}>
      <div className={styles.sheet}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            preload={preload}
            sizes="(min-width: 1024px) 60rem, 100vw"
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder} role="img" aria-label={alt}>
            <span className={styles.cropFrame} />
            <span className={styles.placeholderLabel}>
              <span className={styles.figNum} />
              image placeholder
            </span>
            <span className={styles.placeholderTitle}>{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className={styles.caption}>
          <span className={styles.figNum} />
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
