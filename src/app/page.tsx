import { HeroSheets } from "@/components/intro/HeroSheets";
import { InkNote } from "@/components/intro/InkNote";
import { SkipIntro } from "@/components/intro/SkipIntro";
import { LayerHint } from "@/components/layers/LayerHint";
import { LayerSwitch } from "@/components/layers/LayerSwitch";
import { MarginNote } from "@/components/layers/MarginNote";
import { Redline } from "@/components/layers/Redline";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ExplodedCard } from "@/components/work/ExplodedCard";
import { ProjectCard } from "@/components/work/ProjectCard";
import { getAlsoBuilt, getFeatured } from "@/data/projects";
import { INTRO } from "@/lib/intro";
import Link from "next/link";
import type { CSSProperties } from "react";
import styles from "./page.module.css";

/** Delay and length of one "ink in" step, for the .ink class. */
const inkTiming = ({ delay, duration }: { delay: number; duration: number }) =>
  ({ "--delay": `${delay}ms`, "--ink": `${duration}ms` }) as CSSProperties;

export default function HomePage() {
  return (
    <div className="container">
      <section className={styles.hero} aria-labelledby="hero-title">
        <SkipIntro />
        <HeroSheets />
        <div className={styles.headline}>
          <h1 id="hero-title" className={`${styles.heroTitle} ${styles.ink}`} style={inkTiming(INTRO.headline)}>
            hi, i&rsquo;m tanvi<span className={styles.dot}>.</span>
            {/* sized in em / lh, so they measure the headline's real font-size and line-height */}
            <Redline property="font-size" token="--text-hero" label="above" className={styles.heroSize} />
            <Redline property="line-height" token="0.92" label="below" i={1} className={styles.heroLeading} />
          </h1>
          <InkNote arrow="right" timing={INTRO.welcome} className={styles.welcome}>
            welcome in
          </InkNote>
        </div>
        {/* an annotated line: [text][arrow][note] on wide screens, so both notes share one margin column */}
        <div className={`${styles.noteRow} ${styles.ink}`} style={inkTiming(INTRO.lead)}>
          <p className={styles.lead}>
            I design products, shape what gets built, and get into the code when it helps.
          </p>
          <MarginNote place="beside" tilt={-1.5}>
            this is the pm part
          </MarginNote>
        </div>
        <div className={`${styles.noteRow} ${styles.ink}`} style={inkTiming(INTRO.details)}>
          <p className={styles.mono}>
            product designer · pm · engineer — georgia tech &rsquo;27 — currently at bricklayer ai,
            previously visa
          </p>
          <MarginNote place="beside" i={1} tilt={1}>
            three hats, one person
          </MarginNote>
        </div>
        <div className={styles.ink} style={inkTiming(INTRO.details)}>
          <LayerSwitch />
        </div>
        <InkNote arrow="down" timing={INTRO.scroll} last className={styles.scrollNote}>
          scroll to see the work
        </InkNote>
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
