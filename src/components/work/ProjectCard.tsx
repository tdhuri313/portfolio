import Link from "next/link";
import type { Project } from "@/data/projects";
import { Redline } from "@/components/layers/Redline";
import { SpecLabel } from "@/components/layers/SpecLabel";
import { StatusTag } from "@/components/ui/StatusTag";
import styles from "./ProjectCard.module.css";

// Small flat card for "also built". Featured work uses ExplodedCard.
export function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <Redline property="padding" token="--space-4" label="left" i={project.order} className={styles.padLine} labelClassName={styles.padLabel} />
      <div className={styles.meta}>
        <StatusTag status={project.status} />
        <span className={styles.mono}>
          {project.role} · {project.year}
        </span>
      </div>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.summary}>{project.summary}</p>
      {/* product margin notes are kept to the hero and featured work, where they point at something specific */}
      <SpecLabel
        stack={project.engTag}
        // the case-study variant is itself a link, and links can't nest
        repo={project.hasCaseStudy ? undefined : project.links.repo}
        title={project.title}
        i={project.order}
      />
    </>
  );

  if (project.hasCaseStudy) {
    return (
      <Link href={`/work/${project.slug}`} className={styles.card}>
        {content}
        <span className={styles.cta}>
          view case study <span aria-hidden="true">→</span>
        </span>
      </Link>
    );
  }

  return (
    <article className={styles.card}>
      {content}
      {project.links.live && (
        <a href={project.links.live} className={styles.cta} target="_blank" rel="noreferrer">
          try it live <span aria-hidden="true">↗</span>
          <span className="visually-hidden">(opens in a new tab)</span>
        </a>
      )}
    </article>
  );
}
