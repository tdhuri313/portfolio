import type { Project } from "@/data/projects";
import styles from "./SheetFaces.module.css";

/*
 * What is printed on each vellum sheet. Purely visual: the card hides the
 * stage from assistive tech and repeats the useful text in its caption.
 */

export function DesignFace({ project, figure }: { project: Project; figure: number }) {
  return (
    <div className={styles.design}>
      <div className={styles.designText}>
        <span className={styles.mono}>{project.status}</span>
        <span className={styles.designTitle}>{project.title}</span>
      </div>
      {/* stand-in until real project images exist */}
      <div className={styles.fig}>
        <span className={styles.mono}>fig. {String(figure).padStart(2, "0")}</span>
      </div>
    </div>
  );
}

export function ProductFace({ project }: { project: Project }) {
  return (
    <div className={styles.product}>
      <span className={styles.mono}>key decision</span>
      <span className={styles.note}>{project.productNote}</span>
    </div>
  );
}

export function EngineeringFace({ project }: { project: Project }) {
  return (
    <div className={styles.engineering}>
      {/* stretched across the sheet; vector-effect keeps the 1px stroke crisp */}
      <svg className={styles.measure} viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M8 8h284M8 4v8M292 4v8M8 52h284M8 48v8M292 48v8" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* each card shows its own real stack (or [stack]), from projects.ts */}
      <span className={styles.mono}>stack /</span>
      <span className={styles.token}>{project.engTag}</span>
    </div>
  );
}

/** The resting face: one clean card with the project's figure. */
export function RestingFace({ project, figure }: { project: Project; figure: number }) {
  return (
    <div className={styles.resting}>
      <div className={styles.restingFig}>
        <span className={styles.mono}>
          fig. {String(figure).padStart(2, "0")} — {project.title.toLowerCase()}
        </span>
        <span className={styles.placeholder}>[project image]</span>
      </div>
    </div>
  );
}
