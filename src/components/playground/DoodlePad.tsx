"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { SHEET_UNITS, strokePath, type Point } from "@/lib/doodle";
import { paperFade } from "@/lib/motion";
import styles from "./DoodlePad.module.css";

type Stroke = { pointerId: number; points: Point[] };

/*
 * A vellum sheet to draw on in cherry ink: hold Shift and drag, or turn on drawing mode.
 * Nothing is saved. The stroke being drawn goes straight to its <path>, and only joins React
 * state when it's finished, so drawing never re-renders the strokes already on the sheet.
 */
export function DoodlePad() {
  const [drawingMode, setDrawingMode] = useState(false);
  // clearing swaps in a fresh sheet (new id), so the old ink can fade out on its own
  const [sheet, setSheet] = useState<{ id: number; strokes: string[] }>({ id: 0, strokes: [] });
  const active = useRef<Stroke | null>(null);
  const livePath = useRef<SVGPathElement>(null);

  const isEmpty = sheet.strokes.length === 0;
  const canDraw = (event: { shiftKey: boolean }) => drawingMode || event.shiftKey;

  function start(event: PointerEvent<SVGSVGElement>) {
    if (!canDraw(event) || event.button !== 0 || active.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const bounds = event.currentTarget.getBoundingClientRect();
    active.current = { pointerId: event.pointerId, points: [toSheet(event, bounds)] };
    drawLive();
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    const stroke = active.current;
    if (stroke?.pointerId !== event.pointerId) return;
    if (!canDraw(event)) return finish(event); // Shift was let go mid-drag

    // browsers merge fast moves into one event; the coalesced list has the points in between
    const merged = event.nativeEvent.getCoalescedEvents?.() ?? [];
    const bounds = event.currentTarget.getBoundingClientRect();
    for (const sample of merged.length ? merged : [event]) stroke.points.push(toSheet(sample, bounds));
    drawLive();
  }

  // runs on pointer up, cancel and lost capture; whichever comes first ends the stroke
  function finish(event: PointerEvent<SVGSVGElement>) {
    const stroke = active.current;
    if (stroke?.pointerId !== event.pointerId) return;
    active.current = null;
    drawLive();
    const path = strokePath(stroke.points);
    setSheet((current) => ({ ...current, strokes: [...current.strokes, path] }));
  }

  function drawLive() {
    livePath.current?.setAttribute("d", strokePath(active.current?.points ?? []));
  }

  function clear() {
    if (isEmpty) return;
    setSheet((current) => ({ id: current.id + 1, strokes: [] }));
  }

  // Shift+click normally extends the page's text selection up to the click
  function keepSelection(event: MouseEvent) {
    if (canDraw(event)) event.preventDefault();
  }

  return (
    <section aria-labelledby="doodle-title" className={styles.pad}>
      <div className={styles.head}>
        <div>
          <h2 id="doodle-title" className={styles.title}>
            your turn.
          </h2>
          <p id="doodle-help">
            <span className={styles.mouseHint}>hold shift and drag, or turn on drawing mode.</span>
            <span className={styles.touchHint}>turn on drawing mode, then draw with a finger.</span>
          </p>
        </div>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.control}
            aria-pressed={drawingMode}
            onClick={() => setDrawingMode((on) => !on)}
          >
            drawing mode<span aria-hidden="true">: {drawingMode ? "on" : "off"}</span>
          </button>
          {/* aria-disabled, not disabled: a disabled button would drop keyboard focus after clearing */}
          <button type="button" className={styles.control} aria-disabled={isEmpty} onClick={clear}>
            clear
          </button>
        </div>
      </div>

      {/* "slice" + top-aligned: ink scales evenly with the sheet's width, so it never stretches */}
      <svg
        className={styles.sheet}
        data-drawing={drawingMode}
        viewBox={`0 0 ${SHEET_UNITS} ${SHEET_UNITS}`}
        preserveAspectRatio="xMidYMin slice"
        role="img"
        aria-label={isEmpty ? "blank vellum sheet to draw on" : "vellum sheet with your drawing"}
        aria-describedby="doodle-help"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={finish}
        onPointerCancel={finish}
        onLostPointerCapture={finish}
        onMouseDown={keepSelection}
      >
        <AnimatePresence>
          <motion.g key={sheet.id} exit={{ opacity: 0 }} transition={paperFade}>
            {sheet.strokes.map((path, index) => (
              <path key={index} className={styles.ink} d={path} />
            ))}
          </motion.g>
        </AnimatePresence>
        <path ref={livePath} className={styles.ink} />
      </svg>
    </section>
  );
}

/** Screen position → sheet units, kept on the paper when a drag runs past the edge. */
function toSheet({ clientX, clientY }: { clientX: number; clientY: number }, bounds: DOMRect): Point {
  const x = Math.min(Math.max(clientX - bounds.left, 0), bounds.width);
  const y = Math.min(Math.max(clientY - bounds.top, 0), bounds.height);
  const scale = SHEET_UNITS / bounds.width;
  return { x: x * scale, y: y * scale };
}
