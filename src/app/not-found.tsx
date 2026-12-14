import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";
import styles from "./simple-page.module.css";

export default function NotFound() {
  return (
    <div className={`container ${styles.page}`}>
      <SectionLabel>fig. 404</SectionLabel>
      <h1 className={styles.title}>this page got lost in the stack.</h1>
      <p className={styles.body}>
        <Link href="/">
          <span aria-hidden="true">←</span> back to the drafting table
        </Link>
      </p>
    </div>
  );
}
