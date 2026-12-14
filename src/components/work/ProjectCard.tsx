import Link from "next/link";
import type { Project } from "@/data/projects";
import { StatusTag } from "@/components/ui/StatusTag";
import styles from "./ProjectCard.module.css";

// Flat placeholder card. The exploded vellum-stack version replaces this later.
export function ProjectCard({ project, size = "large" }: { project: Project; size?: "large" | "small" }) {
  const content = (
    <>
      <div className={styles.meta}>
        <StatusTag status={project.status} />
        <span className={styles.mono}>
          {project.role} · {project.year}
        </span>
      </div>
      <h3 className={size === "large" ? styles.titleLarge : styles.titleSmall}>{project.title}</h3>
      <p className={styles.summary}>{project.summary}</p>
      {size === "large" && <p className={styles.mono}>{project.engTag}</p>}
    </>
  );

  if (project.hasCaseStudy) {
    return (
      <Link href={`/work/${project.slug}`} className={`${styles.card} ${styles[size]}`}>
        {content}
        <span className={styles.cta}>
          view case study <span aria-hidden="true">→</span>
        </span>
      </Link>
    );
  }

  return (
    <article className={`${styles.card} ${styles[size]}`}>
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
