"use client";

import { useEffect } from "react";

/*
 * Keyboard users get the default cursor: Tab sets <html data-input="keyboard">, which turns
 * the pencil off in globals.css, and the next real mouse move brings it back.
 * The pencil itself is plain CSS, so it works before (and without) this script.
 */
export function CursorMode() {
  useEffect(() => {
    const root = document.documentElement;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") root.dataset.input = "keyboard";
    };
    const onPointerMove = (event: PointerEvent) => {
      // browsers also fire a move when the page scrolls under a still mouse; that isn't the visitor
      if (event.movementX || event.movementY) delete root.dataset.input;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointermove", onPointerMove);
      delete root.dataset.input;
    };
  }, []);

  return null;
}
