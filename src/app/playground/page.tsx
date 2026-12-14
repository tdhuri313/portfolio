import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectCard } from "@/components/work/ProjectCard";
import { getAlsoBuilt } from "@/data/projects";
import styles from "../simple-page.module.css";

export const metadata: Metadata = { title: "playground" };

export default function PlaygroundPage() {
  return (
    <div className={`container ${styles.page}`}>
      <SectionLabel>field notes / playground</SectionLabel>
      <h1 className={styles.title}>the playground.</h1>
      <p className={styles.body}>[intro copy: side projects and experiments]</p>

      <ul role="list" className={styles.grid}>
        {getAlsoBuilt().map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} size="small" />
          </li>
        ))}
      </ul>

      {/* doodle pad goes here in a later feature */}
      <div className={styles.placeholder}>[doodle pad]</div>
    </div>
  );
}
