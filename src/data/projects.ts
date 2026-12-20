/*
 * All project data lives here. Adding, removing or reordering a project should
 * only mean editing this file (plus its MDX in content/work/ if it has a case study).
 */

export type ProjectStatus =
  | "shipped"
  | "prototype"
  | "internship"
  | "a/b tested"
  | "live"
  | "plugin"
  | "game";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  status: ProjectStatus;
  /** short dusty-rose product-layer note */
  productNote: string;
  /** real stack for the engineering layer (repo projects: from package.json) */
  engTag: string;
  links: { live?: string; repo?: string };
  order: number;
  tier: "featured" | "also-built";
  hasCaseStudy: boolean;
};

export const projects: Project[] = [
  {
    slug: "misread-score",
    title: "Misread Score",
    summary: "A chart linter that scores how likely a chart is to be misread, built on our 50-student study.",
    role: "product design, engineering and user testing",
    year: "2026",
    status: "shipped",
    productNote: "weights match the study's accuracy drops: 49 / 19 / 16 / 16",
    engTag: "next.js · typescript · d3-scale · vitest",
    links: {
      live: "https://misread-score.vercel.app/",
      repo: "https://github.com/tdhuri313/misread-score",
    },
    order: 1,
    tier: "featured",
    hasCaseStudy: true,
  },
  {
    slug: "bricklayer-ai",
    title: "Bricklayer AI",
    summary: "Redesigned onboarding for an AI security platform: 11 steps → 4.",
    role: "product design",
    year: "2026",
    status: "prototype",
    productNote: "audit → jira epic → 11 steps to 4",
    engTag: "react · vercel prototype",
    links: {},
    order: 2,
    tier: "featured",
    hasCaseStudy: true,
  },
  {
    slug: "visa",
    title: "Visa",
    summary:
      "I tested whether AI-generated UI follows Visa's design system, then rebuilt the skills and review process to catch what it was missing.",
    role: "design operations intern",
    year: "2026",
    status: "internship",
    productNote: "AI followed the prompt and broke the rules nobody wrote down",
    engTag: "figma · mcp · ai design skills · jira · confluence",
    links: {},
    order: 3,
    tier: "featured",
    hasCaseStudy: true,
  },
  {
    slug: "options-for-all",
    title: "Options For All",
    summary: "An accessible redesign for a nonprofit, tested with real users.",
    role: "ux design",
    year: "2025",
    status: "a/b tested",
    productNote: "+35% engagement, +20% satisfaction.",
    engTag: "wordpress",
    links: {},
    order: 4,
    tier: "featured",
    hasCaseStudy: true,
  },
  {
    slug: "tab",
    title: "Tab",
    summary: "A Stripe invoicing tool.",
    role: "[role]",
    year: "[year]",
    status: "live",
    productNote: "[product note]",
    engTag: "next.js · typescript · stripe · upstash redis · tailwind",
    links: { live: "https://tab-ejp7.vercel.app", repo: "https://github.com/tdhuri313/tab" },
    order: 1,
    tier: "also-built",
    hasCaseStudy: false,
  },
  {
    slug: "tidy-tokens",
    title: "Tidy Tokens",
    summary: "A Figma plugin for keeping design tokens organized.",
    role: "[role]",
    year: "[year]",
    status: "plugin",
    productNote: "[product note]",
    engTag: "figma plugin api · typescript · esbuild · vitest",
    links: { repo: "https://github.com/tdhuri313/tidy-tokens" },
    order: 2,
    tier: "also-built",
    hasCaseStudy: false,
  },
  {
    slug: "light-up-the-city",
    title: "Light Up the City",
    summary: "A game made for the Game Boy Advance.",
    role: "[role]",
    year: "[year]",
    status: "game",
    productNote: "[product note]",
    engTag: "[stack]",
    links: {},
    order: 3,
    tier: "also-built",
    hasCaseStudy: false,
  },
];

const byOrder = (a: Project, b: Project) => a.order - b.order;

export const getFeatured = () => projects.filter((p) => p.tier === "featured").sort(byOrder);

export const getAlsoBuilt = () => projects.filter((p) => p.tier === "also-built").sort(byOrder);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const caseStudySlugs = () =>
  projects.filter((p) => p.hasCaseStudy).sort(byOrder).map((p) => p.slug);

/** Next case study in display order, wrapping back to the first. */
export function getNextProject(slug: string) {
  const studies = projects.filter((p) => p.hasCaseStudy).sort(byOrder);
  const index = studies.findIndex((p) => p.slug === slug);
  return index === -1 ? undefined : studies[(index + 1) % studies.length];
}
