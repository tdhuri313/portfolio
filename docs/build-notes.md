# build notes

Decisions worth knowing, per feature. The why lives here; the how lives in the code.

## foundation

- **Tokens are the single source of truth.** Every colour, type size, space and shadow is a CSS variable in `src/styles/tokens.css`. Components never hard-code a hex value.
- **Semantic aliases over raw palette.** Components use `--color-label`, `--color-link` and so on, not `--cherry`. Mono labels are black cherry because it passes AA on cream; cherry is accent-only.
- **Fonts through `next/font`.** Variable Fraunces loads the `SOFT` and `opsz` axes; the soft, rounded heading look is `"SOFT" 100` in tokens, not a separate font.
- **Project data in one typed file.** `src/data/projects.ts` drives cards, ordering, case-study routes and "next case study". Adding, removing or reordering a project means editing only that file (plus its MDX).
- **Case-study fields live in MDX frontmatter, card fields in the data file.** `src/types/mdx.d.ts` types the frontmatter for autocomplete and typos in code; it doesn't validate the MDX files themselves.
- **MDX plugins referenced by name.** Turbopack needs serializable options, so `next.config.ts` passes plugin names as strings instead of imports.

## case-study template

- **One list drives the sidebar and the labels.** The frontmatter `sections` list is the single source for the sidebar nav and each "01 / name" label. MDX only writes `<Section id="impact">`.
- **A typo fails the build.** If a `<Section id>` isn't in the frontmatter list, `Section` throws. Pages are prerendered, so this surfaces at build time instead of shipping a broken nav.
- **The page never awaits `params` outside `<Suspense>`.** With partial prefetching, reading URL data in the shell would tie it to one slug. The shell is the container plus a fallback shaped like the header, so nothing shifts when the content streams in.
- **The scroll handler doesn't re-render React.** One rAF-throttled handler drives both the active tab and the progress line; the line is written straight to the DOM as `scaleY`.
- **"Current section" means its top has passed the upper quarter of the viewport.** At the very bottom of the page, the last section always counts as current.
- **Focus follows the nav.** Clicking a section link lets the browser do the hash jump, then moves focus to the section (which is why sections have `tabIndex={-1}`).
- **Mobile nav is a native `<details>`.** It needs no JS to open, and Escape closes it and returns focus to the summary.
- **The active tab isn't colour-only.** It's dusty rose *and* bold *and* pulled out slightly.
- **Figures are numbered by a CSS counter.** The hero is fig. 01 and body figures count up from there; nothing is numbered by hand.

## exploded cards

- **Perspective lives on the table, not each sheet.** All three sheets share one vanishing point. Depth values stay small: with 1500px perspective, more would visibly scale the top sheet.
- **Sheet spacing is a % of the sheet's own height.** `-110%` = one sheet plus a 10% gap, so spacing is even at any card size.
- **Two springs from `src/lib/motion.ts`.** `paperSpring.open` for the quick lift, `paperSpring.settle` for the slower, bouncier landing. They're ported from the Make prototype's CSS curves.
- **Staggered both ways.** On open, the bottom sheet lifts first; on close, the top sheet lands first.
- **The resting face fades back late,** after the landing bounce, so the settle is visible.
- **Hover is mouse/pen only.** Touch uses an explicit "fan layers" toggle; `pointerenter` fires on tap and would fight it.
- **Keyboard focus explodes the card, a mouse click doesn't.** It checks `:focus-visible`. Escape settles it.
- **The whole card is one click target.** The title link stretches across the card with `::after`, and the focus ring goes on the whole card (`.card:has(.link:focus-visible)`).
- **The stage is `aria-hidden`.** Its text is repeated in a screen-reader-only line in the caption.
- **Product sheet = ink on dusty rose.** Dusty-rose text on cream fails contrast.
- **Reduced motion:** no tilt or travel; sheets snap into place and only opacity fades.
- **Smooth-scroll fix:** `data-scroll-behavior="smooth"` on `<html>` lets Next.js turn smooth scrolling off during route changes, so new pages start at the top instead of animating there.

## layer tabs

- **State order: URL → localStorage → all off.** A shared link shows what the sender saw. Storage reads and writes are wrapped in try/catch.
- **State starts as `null`, not "all off".** That stops the default from overwriting saved state before the real state is read after mount.
- **`history.replaceState`, not `useSearchParams`.** It avoids a Suspense boundary and keeps prerendered pages independent of the URL. No history entries are added per toggle.
- **Links drop the query string,** so a small `RouteSync` re-adds it on each route change (or adopts it on back/forward). It reads the pathname, so it sits in its own `<Suspense>`.
- **Visibility is CSS, driven by `<html data-layer-*>`.** That lets server components and MDX carry `<LayerNote>`s. Hidden notes are `display: none`, so screen readers skip them too.
- **Sheets sit under the content, not over it.** A translucent tint over the text failed AA with both layers on (body 4.25:1, labels 3.33:1). The sheets now tint the paper only; with both layers on, body text is 9.4:1. Check with `npm run check:contrast`.
- **Product notes are black-cherry handwriting on a dusty-rose highlighter mark** (about 6.6:1), never dusty-rose text.
- **Card notes are `aria-hidden`** because the card's screen-reader-only line already reads them. Repo links are the exception, and sit above the stretched link.
- **Small cards show repo links only without a case study.** The case-study variant is itself a link, and links can't nest.
- **Desktop tabs are `aria-pressed` buttons; design is a static "always on" label.** A filled or hollow dot shows on/off, so colour isn't the only cue.
- **Mobile uses a native `<dialog>`** for the focus trap, Escape and focus return. Escape and backdrop taps play the exit animation before closing.
- **Keep the right padding in step.** The desktop padding that clears the tabs is in `globals.css` (`.container`) and repeated in `LayerSheets.module.css` (`.frame`), so the blueprint lines match the real content edges.
- **Reduced motion:** sheets fade in place; notes switch to a fade, which the global reduced-motion rule makes effectively instant.
- **Tabs come after the footer in the DOM,** so keyboard users reach the content first.

## layers, v2 (margin notes + redlines)

- **The sheet's edge is the point.** Sheets are oversized (25vh above and below, 6vw to the right) and pivot on the middle of their leading edge, so while one is tipped, only the edge crossing the page shows. There's a 1px edge line, a lit 3px strip and a two-part shadow cast left. It enters at 3° and settles flat on `paperSpring.slide` (~600ms, low bounce).
- **Annotations wait for the landing.** `LayerSheets` sets `<html data-layer-*-landed>` in `onAnimationComplete`, but only if the layer is still on, because that callback also fires after an exit. CSS animations key off it, so server components and MDX can hold annotations. Turning a layer off clears it at once.
- **Product = `MarginNote`; engineering = `Redline` + `SpecLabel`.** They share no visual device: the product layer is rose, handwriting, tilt and arrows; the engineering layer is a grid, straight brackets and mono text, with no rotation.
- **Hero notes live in a margin column.** Each annotated line is a row: [text][arrow][note]. The rows share one width and the note column is fixed (18rem, wide enough for one line), so both notes line up on one left edge and never make a row taller. The arrow is a fixed head plus a shaft with `preserveAspectRatio="none"`, stretched across whatever gap is left, so it always ends just short of its own line. It draws with a clip-path reveal, because dashoffset breaks when the shaft scales.
- **Card notes sit in the flow** under the summary, right-aligned, with the arrow pointing up. No spot on a card face clears the text by 24px: beside the title is ~50px tall between the meta row and the summary, and the stage is covered by the illustration.
- **Marker, not a box.** The highlight is an inline span with a gradient over the lower ~half of each line and `box-decoration-break: clone`. The ink block is a flex item, so it's blockified and couldn't break per line by itself. Notes are `width: max-content; max-width: 24ch`. An absolutely positioned note beside its target used to shrink to the zero space left there, which is why notes wrapped one word per line.
- **Collision check:** the layer annotations were tested at 390, 767, 768, 1099, 1100, 1280, 1440 and 1920px with both layers on. A script measured 24px+ clearance from notes to text, buttons and redlines, that labels stay inside the viewport, and that turning the layers on doesn't shift the hero (from 1100px up; below that, notes in the flow take up space by design).
- **Small-card padding labels hide below a 21rem card** (container query on the card); the bracket stays.
- **Redlines measure themselves.** A bracket is sized with the same token as the layout (or `1em` / `1lh` inside the hero `h1`), then a ResizeObserver reads the rendered px. Labels show real values at any width or zoom.
- **Brackets draw with a clip-path reveal, not dashoffset.** They stretch to layout sizes, and dash lengths go wrong on non-uniformly scaled SVG. The arrows are fixed-size, so they use `pathLength=1` + dashoffset.
- **Hero notes drop into the flow below 1100px.** Hero redlines only show from 1200px, where there's room for their labels.
- **Contrast model:** text is checked on a major grid line (7% + 4% cherry stacked) under both sheets. Thin cherry strokes are checked between lines, since a cherry stroke on a cherry grid line is the same hue. All pass; see `npm run check:contrast`.
- **Reduced motion:** sheets fade in place, and annotations fade without writing, drawing or travel.

## drafting intro (homepage, once per session)

- **The server always sends the finished hero.** The intro is CSS that only applies while `<html data-intro>` is set, so crawlers, no-JS visitors and repeat visits get the content with nothing to undo.
- **An inline script decides before first paint** (`INTRO_SCRIPT` in `src/lib/intro.ts`). It sits first in `<body>`, because it has to run before the header's wordmark paints. React would be too late: the page would flash finished, then restart. It's a string because it can't import anything.
- **It doesn't play** if already seen, if storage is blocked, under reduced motion, with a URL hash, with a layer already on, or if the page took over 2.5s to arrive. A slow load counts as seen.
- **In-app navigation:** inline scripts don't run there, so `SkipIntro` calls the same `start()` in a layout effect, before paint.
- **One spring, two engines.** `cssSpring()` turns `paperSpring.slide` into a CSS `linear()` easing, so the sheets can move before hydration without a second copy of the curve.
- **It ends on the scroll note's `animationend`**, not a timer, so it can't be cut short if the first frame is late. A 4s timer is the fallback. The animation itself runs 2950ms.
- **The paper becomes the tab.** Once the last sheet lands, all three shrink into their layer tabs (top sheet first, 50ms apart), which shows where the layers live. `paperSpring.tuck` has no bounce, because an overshoot would shrink the paper past the tab. On mobile they go into the "layers" pill.
- **The tuck is aimed by measuring.** Tabs size to their text, so CSS can't know where they are. The inline script writes `--tuck-to` on each sheet. It reads `offset*`, which ignores transforms, so a late measurement is still right if a sheet has already started to shrink.
- **`overflow-x: clip` is on `<main>`,** only during the intro. Clipping at the page container would cut the sheets off before they reached the tabs on screens wider than 1450px.
- **One idea per moment.** The sheets are blank and only exist during the intro. Notes and redlines appear only when a layer is on, and the tabs are the only thing naming the layers.
- **No backdrop blur** on these sheets: three this large would be blurred again on every frame.
- **The pencil hint is a fallback,** since the tuck already points at the tabs. It shows 8s after the first scroll of the homepage, once per session, and never if the visitor has toggled a layer. It can land over a project card, so it has its own scrap of cream paper.

## pencil guide (cursor + case-study notes)

- **The pencil is a native CSS cursor,** not a div chasing the mouse: no lag, no animation loop, and it works without JS. Palette hexes are repeated in the token because a data URI can't read CSS variables. A browser that rejects SVG cursors falls back to its default.
- **It only shows for a mouse or trackpad.** `(hover: hover) and (pointer: fine)` rules out touch; high-contrast modes keep the system cursor. `CursorMode` turns it off on Tab and back on at the next real mouse move. Links and buttons keep the hand, and case-study paragraphs and lists keep the I-beam so text still looks selectable.
- **`<PencilNote>` hides whenever a layer is on.** Overlap with layer notes and redlines is impossible, with no shared margin system to maintain. It uses `visibility`, not `display`, so hiding it doesn't move the page.
- **A note reached with a layer on isn't used up.** It writes itself once the layers are off and it's in view.
- **Same handwriting as `MarginNote` (CSS Modules `composes`), without the rose marker.** Rose means "product layer".
- **Margin placement starts at 1440px.** The prose column is ~800px wide, so below that the margin fits about one word per line; there the note sits under its paragraph.
- **Reduced motion:** the start and end states are the same, only the transitions change (instant wipe, `paperFade` opacity), so server and client markup always match.
- **Authoring:** place it right after a paragraph, under ~10 words, 2–3 per page.

## doodle pad (playground)

- **SVG, not canvas.** Ink stays sharp at any zoom, reads `var(--cherry)`, and needs no redraw on resize. Canvas would only pay off with thousands of strokes.
- **The live stroke skips React.** Pointer moves write straight to one `<path>`; the stroke joins state when it ends. Drawing never re-renders the strokes already there.
- **Curves, not line segments.** `strokePath()` runs quadratic curves through the midpoints between samples, and `getCoalescedEvents()` recovers samples the browser merged.
- **Ink never stretches.** Points are stored as if the sheet were 1000 units wide, and the SVG scales by width only. Going from the square mobile sheet to 16:9 can crop the bottom, but not warp the drawing.
- **`touch-action: none` only in drawing mode,** so a finger can scroll past the sheet the rest of the time.
- **Clear swaps the sheet's key,** so `AnimatePresence` fades the old ink while the new sheet is already usable. It's a plain fade, so reduced motion keeps it.
- **Clear uses `aria-disabled`.** A truly disabled button would lose keyboard focus right after it's pressed.
- **Not saved,** on purpose: leaving or refreshing the page gives you a blank sheet.
