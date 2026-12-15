"use client";

import { INTRO_SCRIPT } from "@/lib/intro";

/*
 * Runs while the HTML is parsed, before anything paints. The type swap is Next's documented
 * pattern: React warns about executable <script> tags rendered in the browser.
 */
export function IntroScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }}
    />
  );
}
