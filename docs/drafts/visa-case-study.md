# Visa: case study draft (v2)

Visuals stay simplified because product details are confidential.

---

## Frontmatter / card data

- **claim (title):** Making Visa's design system hold up when AI builds with it.
- **card summary:** I tested whether AI-generated UI follows Visa's design system, then rebuilt the skills and review process to catch what it was missing.
- **role:** design operations intern
- **team:** Design Operations team, Visa
- **timeline:** May–August 2026
- **year:** 2026
- **status:** internship
- **productNote (homepage card):** AI followed the prompt and broke the rules nobody wrote down
- **engTag / stack:** figma · mcp · ai design skills · jira · confluence

Sections (in order): impact · overview · the audit · closing the gaps · the dashboard · reflection

---

## 01 / impact
### AI followed my prompts and still broke the design system's unwritten rules.

- Stress-tested one of the team's AI design skills with 5 prompts across React, Angular and HTML (15 outputs), scoring each against 8 design-system rules the prompts never mentioned.
- Rebuilt the stepper skill with reference patterns. On re-runs, AI split the wizard into a proper stepper, kept step states consistent, and moved focus where the design intended. Implicit-rule scores went up in all 3 frameworks.
- Rebuilt the team's AI design-review skill so it works on code as well as Figma, labels every claim by how sure it is, and links each issue to the design system. Engineers could finally use its output in handoffs.
- Documented the gaps as 3 tickets and submitted every skill edit to the team's design skills review.
- Mapped the team's work across Jira, FigJam and Confluence and found that about 30% of it was orphaned or duplicated.

---

## 02 / overview
### Teams were building UI with AI, and nobody had checked whether it followed the design system.

Teams across Visa had started generating UI code with AI, using the design system as the source of truth. The team used AI design skills: reusable instructions that tell an AI coding agent how to build with the system. If the code drifted from the system, the drift would ship, often in places a quick review wouldn't catch.

Nobody had tested this systematically. I spent the summer doing that, and fixing what I found, for the design operations team that maintains the system and the skills built on it. To make the skills work from the real source, I connected the AI agent to Figma through MCP, so it could read the design system's components directly.

Before changing anything, I talked to design engineers and the design ops team about how work gets handed off and what they wished was easier. Four things kept coming up:
- They didn't know whether they could trust AI reviews, or how to tell a real issue from a guess.
- Every issue looked equally urgent, so it wasn't clear what to fix first.
- Specs and tickets lived in different places, so people wasted time hunting for the latest version.
- Handoffs missed states like errors, empty screens and loading, so work got redone.

I used those four problems to decide what to fix.

<PencilNote> it looked finished. it wasn't. </PencilNote>

---

## 03 / the audit
### AI handled the visuals well and missed what the prompt didn't mention.

**My hypothesis going in**
I expected AI to slip on visual details like tokens, spacing and color, and to leave obvious gaps when the design system didn't cover something.

**How I tested it**
I picked the stepper, a multi-step form, because it's one of the most complex patterns in the system. It has navigation, validation, saved progress and accessibility rules, so it had the most for AI to miss.

I ran the same skill with 5 prompts, each asking for a multi-step form in React, Angular and HTML, for 15 outputs. I scored each one twice:
- **Explicit:** did it do what the prompt asked?
- **Implicit:** did it follow these 8 design-system rules, which no prompt mentioned?
  1. Uses the system's real components instead of custom ones
  2. Uses design tokens for color, spacing and type
  3. Shows step states correctly (completed, current, upcoming)
  4. Shows validation errors in the system's style and placement
  5. Tells people their progress was saved
  6. Moves focus to the new step
  7. Uses proper headings and form labels
  8. Works on mobile

**What I found**
My hypothesis was wrong on both counts. The visual details mostly held up, and the gaps were hard to spot.

AI almost always did what the prompt said, like building 4 steps or adding validation. Everything the prompt didn't mention, AI decided on its own, often in ways that broke the system. On the complex prompts in React and Angular, it crammed the flow into a single wizard screen, skipped the save-state messaging and left focus wherever it happened to land. The output still looked complete at a glance.

**Metric callout:** 15 outputs across 3 frameworks. The first rules AI dropped were the ones keyboard and screen-reader users rely on.

**Instead of:** "Is AI bad at following design systems?"
**I asked:** "How might we make a design system's unwritten rules visible to AI?"

[Figure: explicit vs. implicit results by framework (simplified)]

---

## 04 / closing the gaps
### I fixed the generator, the reviewer and the handoff.

1. **Give AI reference patterns to copy.** The stepper skill described the component but never showed it, so AI guessed. I added:
   - code examples in React, Angular and HTML
   - an anatomy breakdown of the stepper's parts
   - a state table (completed, current, upcoming, error, disabled)
   - do and don't examples
   - an accessibility checklist for the pattern

   When I re-ran the same 5 prompts, AI split the wizard into a real stepper, kept step states consistent across frameworks, and handled accessibility the way the system intends:
   - focus moved to the new step's heading on Next and Back
   - the active step was marked for screen readers (aria-current)
   - error messages were connected to their fields, so screen readers read them with the input

   Implicit-rule scores went up in all 3 frameworks.

2. **Make the reviewer honest.** The team used an AI design-review skill to check work before handoff. I compared its reviews with manual reviews from design engineering. It had four problems:
   - It assumed Figma files and layer names existed, so it broke on coded work.
   - It sometimes made up specific details about the design.
   - It skipped parts of the accessibility check but reported the work as compliant.
   - Its findings had no severity and no links to the design system, so engineers couldn't act on them in handoffs.

   I rebuilt it so that it:
   - labels every finding as observed, assumed, or needing a human to confirm
   - groups checks by visual, behavior, accessibility and content
   - gives each issue a severity
   - links each issue to the design-system guidance it breaks

   If a reviewer sounds certain when it isn't, people stop double-checking its work. The labels showed engineers what had actually been checked and what still needed a person, which answered their question about whether they could trust an AI review. Severity told them what to fix first.

3. **Hand it off so it lasts.** I documented the gaps as 3 tickets and submitted every skill edit to the team's design skills review, so nothing went out before the team had vetted it.

**What I recommended next**
- Re-run this audit whenever a skill changes, the way code gets regression tests.
- Add reference patterns to every component skill, starting with the most complex ones like forms, tables and modals.
- Build the 8 implicit rules into the review skill, so it checks for exactly what AI tends to skip.

[Figure: the review skill's output, before and after (simplified)]

---

## 05 / the dashboard
### The team needed one place for its work, so a new dashboard didn't help.

To understand how the team's work actually moved, I pulled Jira, the FigJam kanban board and Confluence into one dashboard with two-way sync.

With everything in one view, I could count the problem.

**Metric callout:** ~30% of tracked work was orphaned or duplicated.

Orphaned work lived in one tool with no link to the others: cards on the FigJam board that never became Jira tickets, tickets with no link to their spec, and Confluence specs with no ticket, so engineering never saw them. Duplicated work showed up as the same task on the board and in Jira with different statuses, two tickets for the same request filed by different people, and the same spec in more than one Confluence page with different versions. This was the "where's the latest version?" problem engineers had described, now with a number on it.

Nobody used the dashboard except me. Two-way sync didn't change anyone's habits, and I had given the team a fourth place to check. What would actually help was agreeing on one place where work lives, so I recommended making Jira the source of truth, with FigJam and Confluence linking back to tickets instead of tracking status separately.

**Brand refresh**
I also worked on Visa's brand refresh, building on the direction the team had already started: lighter, more minimal, with less blue. I added more whitespace and a consistent spacing scale, checked every accent color for contrast in both light and dark mode, and made icons and illustrations consistent in style. Other teams copy these examples directly, so every choice had to be accessible in both themes and safe to reuse.

[Figure: brand refresh examples (simplified)]

---

## 06 / reflection
### A design system can look consistent and still fail without anyone noticing.

Each part of my summer ended up being about the difference between what a system does and what people assume it does. The AI skipped rules that were never written down, the review skill claimed checks it hadn't done, and about 30% of the team's work was falling between tools that looked organized.

I started the internship thinking design systems were mostly about consistency. I now think trust is the harder problem, and that a system can look consistent and still fail if its working knowledge never gets written down.

*What does your system assume that it never actually says?*

<PencilNote> the rules nobody wrote down broke first. </PencilNote>
