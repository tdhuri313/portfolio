// WCAG contrast of page text with the layer sheets on (npm run check:contrast).
// Sheets sit UNDER the content, so only the background is tinted; the text colour is untouched.
// Colours and tint alphas mirror src/styles/tokens.css: update both together.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const C = { cream: "#F2EBE3", ink: "#1A1414", bc: "#6E0F1F", cherry: "#C41E3A", latte: "#D9C7B8", rose: "#DAB7BF" };
const P = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, hex(v)]));
const over = (base, top, a) => base.map((c, i) => c * (1 - a) + top[i] * a); // top at alpha a over base
const lum = (rgb) => {
  const [r, g, b] = rgb.map((c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// worst-case grain: page grain ~9% ink at its darkest specks, each sheet adds half that
const GRAIN = 0.09;
// engineering grid: text is checked ON a major line (the 120px grid lands on the 24px one, so
// 12% + 7% cherry stack). Thin cherry strokes are checked between lines: a cherry stroke
// crossing a cherry grid line is the same hue, so there is no contrast to measure there.
const GRID = [[P.cherry, 0.12, 0], [P.cherry, 0.07, 0]];
const PRODUCT = [P.rose, 0.28, GRAIN / 2];
const ENG = [P.latte, 0.2, GRAIN / 2];
const sheets = {
  "no layers": [[], []],
  "product": [[PRODUCT], [PRODUCT]],
  "engineering": [[ENG, ...GRID], [ENG]],
  "both": [[PRODUCT, ENG, ...GRID], [PRODUCT, ENG]],
}; // [layers under text, layers under non-text strokes]
const apply = (rgb, layers, isBg) =>
  layers.reduce((c, [tint, a, g]) => { let x = over(c, tint, a); if (isBg && g) x = over(x, P.ink, g); return x; }, rgb);

// [name, text, background (already composited on cream), min ratio]
const latteOn = (a) => over(P.cream, P.latte, a);
// the three drafting-intro sheets, stacked under the hero copy
const intro = [[P.latte, 0.45, GRAIN * 0.3], [P.rose, 0.3, GRAIN * 0.3], [P.cream, 0.4, GRAIN * 0.3]];
const introBg = apply(over(P.cream, P.ink, GRAIN), intro, true);
const cases = [
  ["hero ink on the 3 intro sheets", P.ink, introBg, 4.5],
  ["hero black cherry on the 3 intro sheets", P.bc, introBg, 4.5],
  ["hero note arrow, black cherry (non-text, 3:1)", P.bc, introBg, 3],
  ["body ink on cream page", P.ink, over(P.cream, P.ink, GRAIN), 4.5],
  ["mono label (black cherry) on cream", P.bc, over(P.cream, P.ink, GRAIN), 4.5],
  ["link (black cherry) on cream", P.bc, over(P.cream, P.ink, GRAIN), 4.5],
  ["cherry list marker / crop + (non-text, 3:1)", P.cherry, over(P.cream, P.ink, GRAIN), 3],
  ["body ink on latte 70% (card/chip surface)", P.ink, latteOn(0.7), 4.5],
  ["black cherry on latte 70% (status tag)", P.bc, latteOn(0.7), 4.5],
  ["cream on black cherry (shipped tag)", P.cream, P.bc, 4.5],
  // the marker only covers the lower ~half of each line: the tops of the letters sit on the bare sheet
  ["note above its marker: black cherry on page", P.bc, over(P.cream, P.ink, GRAIN), 4.5],
  ["margin-note arrow, black cherry (non-text, 3:1)", P.bc, over(P.cream, P.ink, GRAIN), 3],
  ["redline bracket, cherry (non-text, 3:1)", P.cherry, over(P.cream, P.ink, GRAIN), 3],
];
// tabs + annotations sit above the sheets, so they're not re-tinted
const fixed = [
  ["tab: black cherry on cream (off)", P.bc, P.cream],
  ["tab: cream on black cherry (design)", P.cream, P.bc],
  ["tab: black cherry on dusty rose (product on)", P.bc, P.rose],
  ["tab: black cherry on latte + cherry grid (eng on)", P.bc, over(P.latte, P.cherry, 0.22)],
  ["tab: black cherry on latte (hover)", P.bc, P.latte],
  ["sheet label: black cherry on cream + both tints", P.bc, apply(P.cream, sheets.both[0], true)],
  // annotations sit in the page, above the sheets, on their own opaque backgrounds
  ["margin note: black cherry on the dusty-rose marker", P.bc, P.rose],
  ["redline label: black cherry on cream chip", P.bc, P.cream],
  ["spec label + repo link: black cherry on cream", P.bc, P.cream],
];

let fail = 0;
const fmt = (n) => n.toFixed(2).padStart(6);
console.log("text with sheets underneath (AA 4.5:1; non-text 3:1):\n" + "".padEnd(46) + Object.keys(sheets).map((k) => k.padStart(13)).join(""));
for (const [name, fg, bg, min] of cases) {
  const cells = Object.values(sheets).map(([text, strokes]) => { const r = ratio(fg, apply(bg, min < 4.5 ? strokes : text, true)); if (r < min) fail++; return (fmt(r) + (r < min ? " ✗" : "  ")).padStart(13); });
  console.log(name.padEnd(46) + cells.join(""));
}
console.log("\nabove the sheets:");
for (const [name, fg, bg] of fixed) { const r = ratio(fg, bg); if (r < 4.5) fail++; console.log(name.padEnd(52) + fmt(r) + (r < 4.5 ? " ✗" : "")); }
console.log(fail ? `\n${fail} FAIL` : "\nall pass AA");
if (fail) process.exitCode = 1; // non-zero so it can gate CI
