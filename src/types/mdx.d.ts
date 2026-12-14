// Case-study-only fields. Card data (title, role, status…) lives in src/data/projects.ts.
type CaseStudySection = {
  /** anchor id, matches <Section id> in the MDX body */
  id: string;
  /** lowercase name shown in the nav and the "01 / name" label */
  name: string;
};

type CaseStudyFrontmatter = {
  /** the title written as a claim, shown as the page h1 */
  claim: string;
  description: string;
  timeline: string;
  team: string;
  heroAlt: string;
  /** optional hero image path (e.g. /work/misread-score/hero.png); placeholder sheet until set */
  heroSrc?: string;
  /** ordered list: the single source for the sidebar nav and section labels */
  sections: CaseStudySection[];
};

declare module "*.mdx" {
  import type { MDXProps } from "mdx/types";

  export const frontmatter: CaseStudyFrontmatter;
  export default function MDXContent(props: MDXProps): React.JSX.Element;
}
