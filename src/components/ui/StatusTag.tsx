import type { ProjectStatus } from "@/data/projects";
import styles from "./StatusTag.module.css";

// Status is always spelled out in text; the fill and dot are reinforcement, not the signal.
export function StatusTag({ status }: { status: ProjectStatus }) {
  const variant =
    status === "shipped" ? styles.shipped : status === "prototype" ? styles.outline : styles.soft;

  return (
    <span className={`${styles.tag} ${variant}`}>
      <span className={styles.dot} aria-hidden="true" />
      {status}
    </span>
  );
}
