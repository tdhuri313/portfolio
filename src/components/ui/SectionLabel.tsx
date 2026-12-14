import styles from "./SectionLabel.module.css";

/** Small mono label, e.g. "01 / impact". */
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className={styles.label}>{children}</p>;
}
