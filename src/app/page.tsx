import { LayerHint } from "@/components/layers/LayerHint";
import { LayerSwitch } from "@/components/layers/LayerSwitch";
import { MarginNote } from "@/components/layers/MarginNote";
import { Redline } from "@/components/layers/Redline";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ExplodedCard } from "@/components/work/ExplodedCard";
import { ProjectCard } from "@/components/work/ProjectCard";
import { getAlsoBuilt, getFeatured } from "@/data/projects";
import Link from "next/link";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className="container">
      {/* hero: the drafting intro will layer on top of this later */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <h1 id="hero-title" className={styles.heroTitle}>
          hi, i&rsquo;m tanvi<span className={styles.dot}>.</span>
          {/* sized in em / lh, so they measure the headline's real font-size and line-height */}
          <Redline property="font-size" token="--text-hero" label="above" className={styles.heroSize} />
          <Redline property="line-height" token="0.92" label="below" i={1} className={styles.heroLeading} />
        </h1>
        {/* an annotated line: [text][arrow][note] on wide screens, so both notes share one margin column */}
        <div className={styles.noteRow}>
          <p className={styles.lead}>
            I design products, shape what gets built, and get into the code when it helps.
          </p>
          <MarginNote place="beside" tilt={-1.5}>
            this is the pm part
          </MarginNote>
        </div>
        <div className={styles.noteRow}>
          <p className={styles.mono}>
            product designer · pm · engineer — georgia tech &rsquo;27 — currently at bricklayer ai,
            previously visa
          </p>
          <MarginNote place="beside" i={1} tilt={1}>
            three hats, one person
          </MarginNote>
        </div>
        <LayerSwitch />
      </section>
      <LayerHint />

      <section id="work" className={styles.section} aria-labelledby="work-title">
        <Redline property="padding-top" token="--space-8" i={2} className={styles.sectionGap} />
        <SectionLabel>01 / selected work</SectionLabel>
        <h2 id="work-title" className={styles.sectionTitle}>
          selected work.
        </h2>
        <ul role="list" className={styles.workGrid}>
          {getFeatured().map((project, index) => (
            <li key={project.slug}>
              <ExplodedCard project={project} figure={index + 1} />
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="also-title">
        <Redline property="padding-top" token="--space-8" i={3} className={styles.sectionGap} />
        <SectionLabel>02 / side projects</SectionLabel>
        <h2 id="also-title" className={styles.sectionTitle}>
          also built.
        </h2>
        <ul role="list" className={styles.alsoGrid}>
          {getAlsoBuilt().map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.section} ${styles.about}`} aria-labelledby="about-title">
        <Redline property="padding-top" token="--space-8" i={4} className={styles.sectionGap} />
        <div>
          <SectionLabel>03 / about</SectionLabel>
          <h2 id="about-title" className={styles.sectionTitle}>
            behind the layers.
          </h2>
          <p className={styles.body}>[about teaser copy]</p>
          <Link href="/about">
            more about me <span aria-hidden="true">→</span>
          </Link>
        </div>
        <figure className={styles.photo}>
          <div className={styles.photoPlaceholder} role="img" aria-label="[photo of tanvi]" />
          <figcaption className={styles.hand}>that&rsquo;s me ↑</figcaption>
        </figure>
      </section>
    </div>
  );
}
