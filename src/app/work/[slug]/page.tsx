import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyHeader } from "@/components/case-study/CaseStudyHeader";
import { Section } from "@/components/case-study/MdxBlocks";
import { SectionNav } from "@/components/case-study/SectionNav";
import { caseStudySlugs, getNextProject, getProject } from "@/data/projects";
import styles from "./page.module.css";

// Every case study is prerendered from the data file.
export function generateStaticParams() {
  return caseStudySlugs().map((slug) => ({ slug }));
}

async function loadCaseStudy(slug: string) {
  const project = getProject(slug);
  // Guard before importing so an unknown slug never reaches the dynamic import.
  if (!project?.hasCaseStudy) notFound();
  const mdx = await import(`@content/work/${slug}.mdx`);
  return { project, Content: mdx.default, frontmatter: mdx.frontmatter as CaseStudyFrontmatter };
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { project, frontmatter } = await loadCaseStudy(slug);
  return { title: project.title, description: frontmatter.description };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const { project, Content, frontmatter } = await loadCaseStudy(slug);
  const next = getNextProject(slug);
  const { sections } = frontmatter;

  // Local override of the global <Section>: hands it this page's frontmatter list,
  // so MDX only writes <Section id="impact"> and the "01 / impact" label is derived.
  const components = {
    Section: (props: { id: string; children: React.ReactNode }) => <Section {...props} sections={sections} />,
  };

  return (
    <article className={`container ${styles.page}`}>
      <CaseStudyHeader
        project={project}
        frontmatter={frontmatter}
        number={caseStudySlugs().indexOf(slug) + 1}
      />

      <div className={styles.layout}>
        <SectionNav sections={sections} />
        <div className={styles.body}>
          <header className={styles.titleBlock}>
            <p className={styles.eyebrow}>{project.title.toLowerCase()} / case study</p>
            <h1 className={styles.title}>{frontmatter.claim}</h1>
          </header>
          <Content components={components} />

          {next && (
            <nav className={styles.next} aria-label="next case study">
              <Link href={`/work/${next.slug}`} className={styles.nextCard}>
                <span className={styles.eyebrow}>
                  next case study <span aria-hidden="true">→</span>
                </span>
                <span className={styles.nextTitle}>{next.title}</span>
                <span>{next.summary}</span>
              </Link>
            </nav>
          )}
        </div>
      </div>
    </article>
  );
}
