import Link from "next/link";
import { LayerNote } from "@/components/layers/LayerNote";
import { SpecLabel } from "@/components/layers/SpecLabel";
import { StatusTag } from "@/components/ui/StatusTag";
import type { Project } from "@/data/projects";
import { Figure } from "./MdxBlocks";
import styles from "./CaseStudyHeader.module.css";

type Props = {
  project: Project;
  frontmatter: CaseStudyFrontmatter;
  /** 1-based position among case studies, shown as "case study / 01" */
  number: number;
};

/** Back link, metadata row, status + live link, and the 16:9 hero sheet (fig. 01). */
export function CaseStudyHeader({ project, frontmatter, number }: Props) {
  const meta = [
    ["role", project.role],
    ["timeline", frontmatter.timeline],
    ["team", frontmatter.team],
  ];

  return (
    <header className={styles.header}>
      <div className={styles.topRow}>
        <Link href="/#work" className={styles.back}>
          <span aria-hidden="true">←</span> back to work
        </Link>
        <span className={styles.mono}>case study / {String(number).padStart(2, "0")}</span>
      </div>

      <div className={styles.metaRow}>
        <dl className={styles.meta}>
          {meta.map(([key, value]) => (
            <div key={key} className={styles.metaItem}>
              <dt className={styles.mono}>{key} /</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.actions}>
          <StatusTag status={project.status} />
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer" className={styles.live}>
              try it live <span aria-hidden="true">→</span>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>

      <div className={styles.layerNotes}>
        <LayerNote layer="product">{project.productNote}</LayerNote>
        <SpecLabel stack={project.engTag} repo={project.links.repo} title={project.title} />
      </div>

      <Figure alt={frontmatter.heroAlt} src={frontmatter.heroSrc} preload />
    </header>
  );
}
