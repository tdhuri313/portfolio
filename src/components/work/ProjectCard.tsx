import Link from "next/link";
import type { Project } from "@/data/projects";
import { StatusTag } from "@/components/ui/StatusTag";
import styles from "./ProjectCard.module.css";

// Small flat card for "also built". Featured work uses ExplodedCard.
export function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <div className={styles.meta}>
        <StatusTag status={project.status} />
        <span className={styles.mono}>
          {project.role} · {project.year}
        </span>
      </div>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.summary}>{project.summary}</p>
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
