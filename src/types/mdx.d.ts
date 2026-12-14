// Case-study-only fields. Card data (title, role, status…) lives in src/data/projects.ts.
type CaseStudyFrontmatter = {
  /** the title written as a claim, shown as the page h1 */
  claim: string;
  description: string;
  timeline: string;
  team: string;
  heroAlt: string;
};

declare module "*.mdx" {
  import type { MDXProps } from "mdx/types";

  export const frontmatter: CaseStudyFrontmatter;
  export default function MDXContent(props: MDXProps): React.JSX.Element;
}
