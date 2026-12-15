import type { CSSProperties, ReactNode } from "react";
import { getFeatured } from "@/data/projects";
import { INTRO } from "@/lib/intro";
import { cssSpring, paperSpring } from "@/lib/motion";
import styles from "./HeroSheets.module.css";

const SHEETS = ["design", "product", "engineering"] as const;
type SheetName = (typeof SHEETS)[number];

/** .place holds a sheet's resting position and tilt; .slide inside it is what moves during the intro. */
function Placed({ name, children }: { name: SheetName; children: ReactNode }) {
  const style = { "--delay": `${INTRO[name].delay}ms` } as CSSProperties;
  return (
    <div className={`${styles.place} ${styles[name]}`}>
      <div className={styles.slide} style={style}>
        {children}
      </div>
    </div>
  );
}

/*
 * The three large vellum sheets behind the hero copy. They stay after the intro. Decorative,
 * so hidden from assistive tech: the same facts are in the project cards below.
 *
 * Papers first, then what's printed on them: inside its own sheet, a print would be washed
 * out by the sheets above it. Each print shares its paper's position and slide, so the two
 * move as one.
 */
export function HeroSheets() {
  const notes = getFeatured().slice(0, 2);
  const style = { "--slide": cssSpring(paperSpring.slide) } as CSSProperties;

  const prints: Record<SheetName, ReactNode> = {
    // stand-in until real project images exist
    design: <div className={styles.figure}>[project image]</div>,
    product: notes.map((project) => (
      <span key={project.slug} className={styles.hand}>
        {project.productNote}
      </span>
    )),
    engineering: (
      <>
        <svg className={styles.measure} viewBox="0 0 300 12" preserveAspectRatio="none" fill="none">
          <path d="M1 6h298M1 1v10M299 1v10" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* the real token that sets how wide these sheets are */}
        <span className={styles.token}>--intro-sheet-width</span>
      </>
    ),
  };

  return (
    <div className={styles.clip} style={style} aria-hidden="true">
      <div className={styles.stage}>
        {SHEETS.map((name) => (
          <Placed key={name} name={name}>
            <div className={styles.paper} />
          </Placed>
        ))}
        {SHEETS.map((name, i) => (
          <Placed key={name} name={name}>
            <div className={styles.print}>
              <span className={styles.label}>
                0{i + 1} / {name}
              </span>
              {prints[name]}
            </div>
          </Placed>
        ))}
      </div>
    </div>
  );
}
