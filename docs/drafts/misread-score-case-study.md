# Misread Score: case study draft (v2)

Source of truth: the misread-score README and lib/research.ts. Lines marked CONFIRM need your check before publishing.

---

## Frontmatter / card data

- **claim (title):** A chart can be right and still be read wrong.
- **card summary:** A chart linter that scores how likely a chart is to be misread, built on our 50-student study.
- **role:** product design, engineering and user testing for Misread Score
- **team:** graduate-student research group, Georgia Tech
- **timeline:** January–May 2026
- **year:** 2026
- **status:** live demo
- **live:** https://misread-score.vercel.app/
- **repo:** https://github.com/tdhuri313/misread-score
- **productNote (homepage card):** weights match the study's accuracy drops: 49 / 19 / 16 / 16
- **engTag / stack:** next.js · typescript · d3-scale · vitest

---

## 01 / impact
### Readers were 60% more accurate on charts revised with Misread Score.

- In testing with the same students, accuracy rose 60% on charts revised with Misread Score compared to the originals. CONFIRM: relative or percentage points, and what was measured.
- I built the tool on our group's study of 50 students and 500 chart readings. It scores misread risk from 0 to 100 and suggests fixes.
- Each check is weighted by its measured accuracy drop: 49, 19, 16 and 16.
- The research group made zero-based axes the default in its chart templates. CONFIRM whether this came from your recommendation.

---

## 02 / overview
### AI gets the data right and still leads people to the wrong conclusion.

Anyone can generate a chart in seconds now, with AI tools or a dashboard builder, and the numbers are usually correct. The problems come from formatting. A bar axis that starts at 50 makes a 7.7% difference look like 200%. A heatmap with no legend leaves people guessing which color means more.

Our research group measured how much these choices change what people conclude. My job was to put those findings in front of the people making charts, at the moment they make them, and then test whether it changed what readers took away.

I built it for analysts, researchers and anyone making charts with AI who wants to know how a chart will be read before they share it.

<PencilNote> the data was right. the reading wasn't. </PencilNote>

---

## 03 / the research
### A missing color legend cut accuracy by 45 points, three times more than a cut axis.

**My hypothesis going in**
I expected the truncated axis to do the most damage. It's the chart mistake everyone warns about.

**What the group tested**
50 students completed 500 chart readings. Each chart variant changed one formatting factor from a clean version, so each factor's effect could be measured on its own. We scored how accurately people answered questions about what each chart showed.

| Formatting issue | Clean accuracy | With the issue | Drop | Score weight |
|---|---|---|---|---|
| Color with no legend | 95% | 50% | −45 | 49 |
| Dense layout | 80% | 62% | −18 | 19 |
| Truncated axis | 85% | 70% | −15 | 16 |
| Indirect labels | 88% | 73% | −15 | 16 |

The truncated axis tied for last. The issue I'd overlooked, color without a legend, was the worst by far.

**Metric callout:** −45 points. Accuracy when color had no legend.

<PencilNote> i bet on the axis. i was wrong. </PencilNote>

[Figure: the four chart variants, clean vs. with the issue]

---

## 04 / key decisions
### I designed the tool around the reader's first five seconds.

**Instead of:** "Which formatting rules does this chart break?"
**I asked:** "What will someone conclude in the first five seconds, and is that true?"

1. **Check charts where they're made.** The group already had recommendations, like starting bar axes at zero. A guideline only helps if someone remembers it while making a chart. So I built a linter that people paste a chart into (a sample, a JSON spec or a CSV) and get feedback right away. CONFIRM this reasoning matches yours.

2. **Weight each check by what the study measured.** The weights are roughly proportional to the accuracy drops (45 : 18 : 15 : 15), rounded to add up to 100.
   - A missing legend counts about three times as much as a cut axis, because it hurt readers about three times as much.
   - A check that doesn't apply to a chart is left out of the score, so a bar chart is never penalized for a heatmap rule.

3. **Show the likely misreading first.** My first version listed every rule a chart broke. The list was hard to read, which was the exact problem the tool was supposed to solve. I rebuilt the results around two lines: what a reader will likely take away, and what the data actually supports.
   - For bars at 52 and 56 on an axis starting at 50, the tool shows "B looks three times as big as A." The data says B is about 8% higher.

4. **Make every fix optional.** Sometimes a cut axis or a crowded dashboard is the right call for its audience. Each fix is a suggestion that's applied with one click and can be undone.

5. **Cut what the study couldn't support.** The design included a report export, a browser extension, image upload, integrations and more checks. I cut all of them. Image upload and extra checks would have meant scoring things we had no data for. The four checks the study backs came first.

[Figure: the takeaway next to what the data supports]

---

## 05 / how it's built
### One chart spec drives every check, fix and render.

A single ChartSpec type feeds the checks, the fixes, the renderer and the editor. Pasted JSON and uploaded CSVs are checked against it with readable error messages.

Each check is a pure function. It takes a chart spec and returns whether it applies, a severity from 0 to 1, and its weight. The score only counts the checks that apply:

```
risk = round( Σ(weight × severity) / Σ(weights of applicable checks) × 100 )
```

The truncated-axis check uses a lie factor: the visual difference between the shortest and tallest bar divided by the actual difference. The sample chart (A = 52, B = 56, axis at 50) has a lie factor of 26x. The bars look 200% apart when the real gap is 7.7%.

I wrote my own SVG renderer and used d3 only for scales. Legends and labels get reserved space, so they never overlap the chart or get cut off. There's no database or API; charts and CSVs stay in the browser. Vitest covers the scoring, the fixes, the takeaways and CSV parsing.

Stack: Next.js, TypeScript, d3-scale, Vitest, deployed on Vercel.

[Figure: chart spec → checks → score and takeaway → suggested fixes]

---

## 06 / results
### The same students read the revised charts more accurately.

**Metric callout:** 60%. Improvement in reading accuracy on charts revised with Misread Score. CONFIRM the caption.

**Before and after, on the sample chart**
- Before: the axis starts at 50, the lie factor is 26x, and the likely takeaway is "B looks three times as big as A."
- After: the axis starts at zero and the bars are labeled directly. The lie factor is 1.0x, and the takeaway is "B is slightly higher than A."

**What it doesn't catch**
It reads formatting. It can't tell whether the numbers are wrong, stale or cherry-picked, or whether a title or time window is framing the story. It doesn't check dual axes, 3D effects or scaled icons yet.

The weights come from one study, with students as participants. I've set up a holdout check that derives weights from one group of participants and tests them on another. Until that runs, I describe the score as a checklist that flags likely misreadings, and the tool says so too.

**What's next**
- Run the holdout check to validate the weights.
- Add checks for dual axes and crowded pie charts, after testing them.
- Explore a check that runs before a chart ships, inside the tools teams already use.

[Figure: the Original / Fixed toggle]

---

## 07 / reflection
### The tool had to pass its own test first.

I went in thinking the data would matter most. What surprised me was how much a small formatting detail, like a missing legend, changed what people concluded.

My first version made the same mistake it was built to catch: it listed everything and was hard to read. Rebuilding it around one takeaway made it useful, and I now design any screen that shows data that way.

*If formatting alone can change what people conclude, what else should we check before we share a chart?*

<PencilNote> my first version broke its own rules. </PencilNote>
