import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import styles from "../simple-page.module.css";

export const metadata: Metadata = { title: "about" };

export default function AboutPage() {
  return (
    <div className={`container ${styles.page}`}>
      <SectionLabel>field notes / about</SectionLabel>
      <h1 className={styles.title}>behind the layers.</h1>
      <p className={styles.body}>[about copy: who i am, how i work across design, product and engineering]</p>
      <p className={styles.body}>[about copy: what i&rsquo;m looking for next]</p>
    </div>
  );
}
