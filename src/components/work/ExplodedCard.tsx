"use client";

import Link from "next/link";
import { useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";
import type { Project } from "@/data/projects";
import { MarginNote } from "@/components/layers/MarginNote";
import { Redline } from "@/components/layers/Redline";
import { SpecLabel } from "@/components/layers/SpecLabel";
import { StatusTag } from "@/components/ui/StatusTag";
import { paperFade, paperSpring } from "@/lib/motion";
import { DesignFace, EngineeringFace, ProductFace, RestingFace } from "./SheetFaces";
import styles from "./ExplodedCard.module.css";

/*
 * Exploded geometry (from the prototype's homepage card). Each strip is a third
 * of the stage; `rise` is a % of the strip's own height, so 110% = one strip + a 10% gap.
 * Depth is small on purpose: with 1500px perspective, more would visibly scale the top sheet.
 */
const LAYERS = [
  { name: "design", rise: "0%", depth: 6, shift: 0, className: styles.sheetDesign },
  { name: "product", rise: "-110%", depth: 15, shift: 2, className: styles.sheetProduct },
  { name: "engineering", rise: "-220%", depth: 24, shift: 4, className: styles.sheetEngineering },
] as const;

const TILT = 21; // degrees the card tips back when exploded

type Props = {
  project: Project;
  /** figure number printed on the sheet ("fig. 01") */
  figure: number;
  /** optional line above the title, e.g. "next case study →" */
  eyebrow?: string;
};

export function ExplodedCard({ project, figure, eyebrow }: Props) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false); // touch: tap-to-expand
  const open = hovered || focused || pinned;

  // Mouse/pen only: on touch, pointerenter fires on tap and would fight the toggle.
  const onPointerEnter = (e: PointerEvent) => e.pointerType !== "touch" && setHovered(true);
  // Keyboard focus explodes the card; a mouse click that focuses the link shouldn't re-trigger it.
  const onFocus = (e: FocusEvent) => setFocused(e.target.matches(":focus-visible"));
  const onBlur = (e: FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setFocused(false);
      setPinned(false);
    }
  };

  // Lifting uses the snappy spring, settling the bouncier one.
  // Reduced motion: no tilt or travel, positions snap and only opacity fades.
  const sheetTransition = (index: number): Transition => {
    if (reduceMotion) return { default: { duration: 0 }, opacity: paperFade };
    const spring = open ? paperSpring.open : paperSpring.settle;
    return {
      default: { ...spring, delay: open ? index * 0.04 : (2 - index) * 0.03 },
      // on close, stay visible long enough for the landing bounce, then hide under the resting face
      opacity: open ? { duration: 0.14 } : { delay: 0.36, duration: 0.18 },
    };
  };

  const restingTransition: Transition = open
    ? { duration: 0.14 }
    : { delay: reduceMotion ? 0 : 0.3, duration: 0.22 };

  return (
    <article
      className={styles.card}
      data-open={open}
      onPointerEnter={onPointerEnter}
      onPointerLeave={() => setHovered(false)}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      {/* the stage is pure illustration; its text is repeated in the caption below */}
      {/* engineering redline on the stage's real inner padding (--pad) */}
      <Redline property="padding" token="--space-4" i={figure} className={styles.padLine} />
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.table}>
          {LAYERS.map((layer, index) => (
            <motion.div
              key={layer.name}
              className={`${styles.sheet} ${layer.className}`}
              initial={false}
              animate={
                open
                  ? {
                      opacity: 1,
                      y: layer.rise,
                      x: reduceMotion ? 0 : layer.shift,
                      z: reduceMotion ? 0 : layer.depth,
                      rotateX: reduceMotion ? 0 : TILT,
                    }
                  : { opacity: 0, y: "0%", x: 0, z: 0, rotateX: 0 }
              }
              transition={sheetTransition(index)}
            >
              {index === 0 && <DesignFace project={project} figure={figure} />}
              {index === 1 && <ProductFace project={project} />}
              {index === 2 && <EngineeringFace project={project} />}
              <span className={styles.label}>
                <span className={styles.leader} />
                0{index + 1}
                <span className={styles.labelName}> / {layer.name}</span>
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.resting}
          initial={false}
          animate={{ opacity: open ? 0 : 1 }}
          transition={restingTransition}
        >
          <RestingFace project={project} figure={figure} />
        </motion.div>
      </div>

      <div className={styles.caption}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <div className={styles.meta}>
          <StatusTag status={project.status} />
          <span className={styles.mono}>
            {project.role} · {project.year}
          </span>
          {/* touch devices only (see CSS): hover doesn't exist there, so expanding is a tap */}
          <button
            type="button"
            className={styles.toggle}
            aria-pressed={pinned}
            onClick={() => setPinned((value) => !value)}
          >
            {pinned ? "settle layers" : "fan layers"}
            <span className="visually-hidden"> for {project.title}</span>
          </button>
        </div>
        <h3 className={styles.title}>
          {/* stretched link: its ::after covers the whole card, so the card is one click target */}
          <Link href={`/work/${project.slug}`} className={styles.link}>
            {project.title}
          </Link>
        </h3>
        <p className={styles.summary}>{project.summary}</p>
        {/* in the flow, right-aligned under the summary, arrow up at it: clear of every line of text */}
        <MarginNote i={figure} tilt={figure % 2 ? -2 : 1.5} decorative className={styles.productNote}>
          {project.productNote}
        </MarginNote>
        <p className="visually-hidden">
          Product note: {project.productNote}. Built with: {project.engTag}.
        </p>
        {/* layer annotations: decorative copies of the sr-only line above, except the repo link */}
        <SpecLabel
          stack={project.engTag}
          repo={project.links.repo}
          title={project.title}
          stackDecorative
          i={figure}
        />
        <span className={styles.cta} aria-hidden="true">
          view case study →
        </span>
      </div>
    </article>
  );
}
