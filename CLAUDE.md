# Tanvi Dhuri — Portfolio ("built in layers")

## What this is
My personal portfolio site. I'm a Georgia Tech Computational Media (CS + Design) senior, graduating May 2027, applying to product design, product management, and front-end/design engineering roles. The site has to prove all three: strong design, strong product thinking, and real engineering. It should feel like an experience, not a template.

## How we work together
- You build; I review. Write the code for each feature yourself.
- For big features, give me a short plan first (files + approach) and wait for my OK. Small fixes, just do them.
- After each feature, give me a brief summary: what you built, which files changed, and any non-obvious decisions, so I can review the diff and defend the code in an interview.
- One feature at a time. Don't touch unrelated files.
- Add short comments only where a decision isn't obvious.

## Reference prototype
`reference/make-prototype/` holds an exported Figma Make prototype of the design (style tile, motion lab, home, Misread Score case study). Use it as a visual and motion reference: layout, copy, timings, spring settings, SVG stroke animations. Do NOT import from it or copy it wholesale. Rebuild everything cleanly in this project's structure, with this project's tokens. Never modify that folder.

## Brand: "built in layers"
My work is built in layers: design, product, engineering. Shown as physical, translucent tracing-paper (vellum) sheets on a designer's drafting table. Warm, editorial, tactile, playful but confident. Feels like a designer's journal ("vol. 01", "fig. 01", "field notes"). Avoid any Figma-like UI chrome. Copy is mostly lowercase, casual, specific.

### Palette (only these)
- `--cream` #F2EBE3: page/paper background, with a very subtle paper grain
- `--ink` #1A1414: body text
- `--black-cherry` #6E0F1F: headings, wordmark, primary buttons, "shipped" tags
- `--cherry` #C41E3A: small accents only: hand-drawn circles/arrows, links, engineering measurement lines
- `--latte` #D9C7B8: card surfaces, chips, borders, paper tabs
- `--dusty-rose` #DAB7BF: product-layer annotations, highlights, active states
Cherry is used sparingly. Error states must not rely on cherry alone (add an icon/text).

### Typography
- Headings: Fraunces: soft, rounded optical style, ~600 weight, normal letter-spacing (NOT condensed or tightly tracked)
- Body: DM Sans
- Labels, measurements, tags: IBM Plex Mono at a readable size with light letter-spacing
- Annotations only: a handwritten font
- Load fonts with `next/font`.

### Wordmark
"tanvi" in black cherry Fraunces with a hand-drawn cherry ellipse around it (SVG), small handwritten "a maker's mark" beneath when space allows.

## Signature interactions
1. **Drafting intro** (homepage, first visit per session only): blank cream paper → cherry pen stroke draws the ellipse around "tanvi" (SVG stroke animation) → "built in layers." / headline inks in → three large vellum sheets (~70% of stage width) slide in behind the text, offset slightly and blank → the sheets shrink into their side tabs (the paper becomes the tab; on mobile, into the layers pill) → one handwritten note writes itself ("scroll to see the work ↓"). The hero then rests clean, with no sheets: notes and redlines only appear when a layer is on. Under 3 seconds total. Always-visible "skip intro" link. Store "seen" in sessionStorage (wrapped in try/catch).
2. **Exploded project cards:** each project card is a stack of three translucent vellum sheets (70–80% opacity, slight backdrop blur, paper grain, soft edge shadow). Resting: perfectly stacked as one clean card, faint hint of layers through the translucency. Hover/focus: in 3D perspective (card tilted back ~20–25°), sheets lift straight up along Z and spread vertically with even gaps (design bottom, product middle, engineering top), each readable, with labels + leader lines ("01 / design", "02 / product", "03 / engineering"). Settle back with a soft spring bounce. Keyboard-accessible (focus triggers it).
3. **Pencil guide:** a custom pencil cursor on pointer devices (default cursor on touch). As sections scroll into view, short handwritten margin notes write themselves in stroke by stroke (IntersectionObserver). 2–3 notes per page max.
4. **Layer tabs:** three paper tabs (design / product / engineering) fixed on the right edge on every page. Design is always on. Product slides a translucent vellum sheet over the page with dusty-rose handwritten annotations (key decisions, metrics). Engineering slides a blueprint vellum sheet with cherry measurement lines, token names, stack tags, and repo links. Paper-sliding animation. State in URL param + localStorage (try/catch).
5. **Doodle pad** (playground/about): hold Shift or toggle "drawing mode" to draw in cherry ink on a vellum sheet; "clear" erases. Not persisted.

### Later (not v1, don't build unless I ask)
- Guestbook: "leave a note on the drafting table." Persisted visitor notes with an approval queue (database + API + simple admin page + rate limiting).
- Ghost cursors / any other extras.

### Motion rules
- Framer Motion for sheets/springs; SVG stroke-dasharray for drawing/handwriting.
- Springs, not linear easing. Paper should feel soft and slightly floaty.
- Respect `prefers-reduced-motion`: replace movement with simple fades, skip the intro.
- Keep animations cheap (transform/opacity only). Lighthouse 90+.

## Pages
- **Home:** nav ("tanvi" wordmark left; work, playground, about, say hi right) → drafting intro / hero ("hi, i'm tanvi." + "I design products, shape what gets built, and get into the code when it helps." + mono line "product designer · pm · engineer — georgia tech '27 — currently at bricklayer ai, previously visa") → "selected work." (4 exploded project cards, staggered 2-col) → "also built." (3 small cards) → "behind the layers." about teaser (taped photo, "that's me ↑") → footer.
- **Case study** (`/work/[slug]`): see format below.
- **About**, **Playground** (side projects + doodle pad), **404** ("this page got lost in the stack").
- **Footer:** "designed in figma, built in vs code, fueled by café lattes." / "that's the bottom. say hi?" with email, linkedin, github, resume links / mono "tanvi dhuri — built in layers."

## Case study format (matches my existing case studies)
- Header: "← back to work", metadata row (role · timeline · team), status tag, "try it live →" if applicable, large 16:9 hero on a vellum sheet, then the title written as a claim.
- **Sticky left sidebar** section nav: vertical list of small stacked paper tabs in IBM Plex Mono, active section highlighted in dusty rose, thin cherry vertical progress line. On mobile → "on this page ↓" dropdown at top. Layer tabs stay on the right edge.
- Sections, each = small mono label ("01 / impact") + large Fraunces heading written as a full-sentence claim + clean DM Sans body, major sections end in a 16:9 image:
  1. impact: outcome-first bullets, each with a number
  2. overview: 2 short paragraphs, no visuals
  3. research / the audit: "My hypothesis going in" + method + big standalone metric callout
  4. key decisions: "Instead of: / I asked:" reframing block + 3 numbered decisions (bold lead-in, prose, nested bullets)
  5. how it's built: blueprint vellum sheet with architecture diagram + small code snippet
  6. results: big metric callout + before/after comparison
  7. reflection: claim heading, 2 short paragraphs, closing question in italics
- End: "next case study →" exploded vellum card, contact line, footer.
- Case study content lives in MDX files with frontmatter. Body text stays clean and readable; personality comes from annotations, vellum, motion.

## Projects
Projects will change, so keep all project data in one typed file (`src/data/projects.ts`: slug, title, summary, role, year, status, product note, eng tag, links, order) plus one MDX file per case study in `content/work/`. Adding/removing/reordering a project should only mean editing that data file.

Current lineup:
1. **Misread Score:** "A chart linter that scores how likely a chart is to be misread, built on our 50-student study." Product design, engineering and user testing. Status: shipped (used by a Georgia Tech research group). Live: https://misread-score.vercel.app/
2. **Bricklayer AI:** "Redesigned onboarding for an AI security platform: 11 steps → 4." Product design. Status: prototype. Genericized/invented data only.
3. **Visa:** "I tested whether AI-generated UI follows Visa's design system, then rebuilt the skills and review process to catch what it was missing." Design operations intern, Design Operations team, May–August 2026. Status: internship. No confidential data; keep visuals simplified/redrawn.
4. **Options For All:** "An accessible redesign for a nonprofit, tested with real users." UX design. Status: a/b tested (+35% engagement, +20% satisfaction). Did not launch; never call it "shipped."
Also built (small cards): Tab (Stripe invoicing tool, live: https://tab-ejp7.vercel.app), Tidy Tokens (Figma plugin), Light Up the City (Game Boy Advance game).

Never invent metrics, team members, or outcomes. Use clearly marked placeholders like [timeline] when info is missing.

## Stack
- Next.js (App Router) + TypeScript, deployed on Vercel
- Styling: CSS variables as design tokens (single source of truth in `src/styles/tokens.css`) + CSS Modules. No Tailwind.
- MDX for case studies
- Framer Motion for animation

## Rules
- Mobile: project cards stack in one column; exploded hover becomes tap-to-expand; layer tabs become a small floating pill that opens a bottom sheet; sidebar nav becomes a dropdown; pencil cursor off on touch.
- Accessible: semantic HTML, keyboard navigable (all hovers also work on focus), visible focus states, AA contrast (mono labels must pass), alt text, no autoplay sound.
- Performance: Lighthouse 90+; lazy-load images and heavy animation.
- Keep components small and readable.
