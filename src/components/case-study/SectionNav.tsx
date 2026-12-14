"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import styles from "./SectionNav.module.css";

/*
 * Sticky "on this page" nav for case studies.
 * Desktop: a column of paper tabs with a cherry progress line.
 * Mobile: a sticky <details> dropdown. Only one is visible at a time (CSS).
 */
export function SectionNav({ sections }: { sections: CaseStudySection[] }) {
  const [active, setActive] = useState<string | null>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    let frame = 0;

    // One rAF-throttled scroll handler drives both the active tab and the progress line.
    // The line is written straight to the DOM so scrolling never re-renders React.
    function measure() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const tops = sections.map((s) => document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity);
        // a section counts as "current" once its top passes the upper quarter of the viewport
        const line = window.innerHeight * 0.25;
        const last = sections.length - 1;
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

        const index = atBottom ? last : tops.findLastIndex((top) => top <= line);
        // fraction runs 0 → 1 between the first and last tab centers
        let fraction = 0;
        if (index >= last) fraction = 1;
        else if (index >= 0) fraction = (index + (line - tops[index]) / (tops[index + 1] - tops[index])) / last;

        setActive(index < 0 ? null : sections[index].id);
        if (progress.current) {
          progress.current.style.transform = `scaleY(${Math.min(Math.max(fraction, 0), 1)})`;
        }
      });
    }

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [sections]);

  function handleSelect(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (menu.current) menu.current.open = false;
    // Let the browser do the hash jump (smooth unless reduced motion, see globals.css),
    // then move focus so keyboard and screen reader users continue from the section.
    const target = document.getElementById(id);
    requestAnimationFrame(() => target?.focus({ preventScroll: true }));
  }

  const links = (
    <ul className={styles.list} role="list">
      {sections.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            onClick={(event) => handleSelect(event, s.id)}
            aria-current={active === s.id ? "location" : undefined}
            className={styles.tab}
          >
            {s.name}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.root}>
      <details
        ref={menu}
        className={styles.mobile}
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary className={styles.summary}>
          on this page <span aria-hidden="true" className={styles.chevron}>↓</span>
        </summary>
        <nav aria-label="case study sections" className={styles.dropdown}>
          {links}
        </nav>
      </details>

      <nav aria-label="case study sections" className={styles.desktop}>
        <p className={styles.heading}>on this page</p>
        <div className={styles.track}>
          <span className={styles.rail} aria-hidden="true">
            <span ref={progress} className={styles.fill} />
          </span>
          {links}
        </div>
      </nav>
    </div>
  );
}
