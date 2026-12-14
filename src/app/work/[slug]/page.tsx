import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudyHeader } from "@/components/case-study/CaseStudyHeader";
import { Section } from "@/components/case-study/MdxBlocks";
import { SectionNav } from "@/components/case-study/SectionNav";
import { ExplodedCard } from "@/components/work/ExplodedCard";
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

/*
 * The page itself never awaits params: with Partial Prefetching, reading URL data
 * outside <Suspense> ties the prefetched shell to one slug. The shell is the
 * container + a paper-shaped fallback, shared by every case study link.
 */
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <article className={`container ${styles.page}`}>
      <Suspense fallback={<CaseStudyFallback />}>
        <CaseStudy params={params} />
      </Suspense>
    </article>
  );
}

/** Mirrors the header's footprint (back link + 16:9 hero sheet) so nothing shifts when it streams in. */
function CaseStudyFallback() {
  return (
    <div className={styles.fallback} aria-busy="true">
      <Link href="/#work" className={styles.fallbackBack}>
        <span aria-hidden="true">←</span> back to work
      </Link>
      <div className={styles.fallbackHero} />
      <span className="visually-hidden">loading case study</span>
    </div>
  );
}

async function CaseStudy({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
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
    <>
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
              <div className={styles.nextCard}>
                <ExplodedCard
                  project={next}
                  figure={caseStudySlugs().indexOf(next.slug) + 1}
                  eyebrow="next case study →"
                />
              </div>
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
