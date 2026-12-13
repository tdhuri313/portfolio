# Tanvi Dhuri — Portfolio

## What this is
My personal portfolio site. I'm a Georgia Tech Computational Media (CS + Design) senior, graduating May 2027, applying to product design, product management, and front-end/design engineering roles. The site has to prove all three: strong design, strong product thinking, and real engineering.

## How we work together
- You build; I review. Write the code for each feature yourself.
- For big features, give me a short plan first (files + approach) and wait for my OK. Small fixes, just do them.
- After each feature, give me a brief summary: what you built, which files changed, and any non-obvious decisions — so I can review the diff and defend the code in an interview.
- One feature at a time. Don't touch unrelated files.
- Add short comments only where a decision isn't obvious.

## Concept: "Now Boarding" (travel theme)
- **Landing (v1):** split-flap board animates in ("NOW BOARDING · TANVI DHURI · DESIGN / PRODUCT / ENGINEERING"). Visitor picks a ticket class = lens: Design / Product / Engineering. Always show a "Skip to work" link.
- **Home (v1):** departures board. Each project is a row: Flight code, Destination (project), Status (LANDED / IN FLIGHT / BOARDING), Gate (Research / Product / Systems / Engineering). Hovering a row opens an airplane-window preview of the project.
- **Nav (v1):** subway-map sidebar with 3 colored lines (Design, Product, Engineering); projects are stations.
- **Case studies (v1):** itinerary structure:
  1. Boarding pass: one-line summary ("I built X to help Y do Z") + role, team, timeline
  2. Departure: the problem and what it costs people
  3. In-flight demo: one real task, start to finish
  4. Flight path: how it works + why this approach
  5. Inspection: how it was tested + results
  6. Turbulence: a failure + what changed
  7. Next destination: what's next and what I'd leave out
  A small plane moves along a flight path as the scroll progress bar.
- **Ticket-class lens (v1):** the selected class reorders/expands case study sections (Product → problem, metrics, tradeoffs first; Design → flows/visuals first; Engineering → architecture, stack, repo first). Stored in a URL param + localStorage (wrapped in try/catch).
- **About:** passport ID page. **Contact:** postcard form ("Next stop: NYC, 2027"). **404:** "You missed your flight."

### Later (not v1 — don't build unless I ask)
- Cabin Settings panel: live design-system controls (mode, accent color, type, density, corners, motion, sound) + "View tokens" JSON. Build the token system so this is easy to add later.
- Passport stamps: each finished case study stamps the visitor's passport; all stamps unlock the Souvenir Shop (Playground).

## Visual direction: modern + vintage mix
- Modern base: clean grid, crisp sans-serif for UI and body, airport-wayfinding clarity, split-flap motion, high contrast.
- Vintage touches: boarding passes, ink stamps, ticket stubs, postcard textures, a serif or mono accent for headings/labels.
- Rule: vintage is decoration on top of a modern, readable layout — never at the cost of legibility.

## Projects
Projects will change, so keep all project data in one typed file (`src/data/projects.ts`: title, flight code, status, gate, summary, role, team, timeline, links) plus one MDX file per case study in `content/projects/`. Adding, removing, or reordering a project should only mean editing that data file.

Current plan (in order):
1. Bricklayer AI — Community Edition onboarding (11 steps → 4), Compare Runs, alerts framework (genericized/invented data only)
2. Misread Score (+ Misread Bench) — research → shipped tool; live at https://misread-score.vercel.app/
3. Visa — AI-assisted design system workflow (no confidential data; redraw visuals)
4. Options For All — accessibility redesign, A/B testing, +20% satisfaction / +35% engagement
5. Tab — Stripe invoicing tool (optional 5th / Playground); live at https://tab-ejp7.vercel.app

## Stack
- Next.js (App Router) + TypeScript, deployed on Vercel
- Styling: CSS variables as design tokens (single source of truth in `src/styles/tokens.css`), CSS Modules for components. No Tailwind.
- Case studies in MDX with frontmatter
- Motion: Framer Motion; must respect `prefers-reduced-motion`

## Rules
- Mobile fallbacks: departures board → simple list; subway map → bottom nav; hover previews → tap.
- Accessible: semantic HTML, keyboard navigable, visible focus, AA contrast, alt text, no autoplay sound.
- Performance: Lighthouse 90+; lazy-load images and heavy animation.
- The theme lives in the wrapper (home, nav, transitions, contact). Case study body text stays clean and readable.
- Keep components small and readable.
