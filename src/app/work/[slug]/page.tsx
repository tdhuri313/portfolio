import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusTag } from "@/components/ui/StatusTag";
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

  return (
    <article className="container">
      <header className={styles.header}>
        <Link href="/#work" className={styles.back}>
          <span aria-hidden="true">←</span> back to work
        </Link>
        <p className={styles.meta}>
          {project.role} · {frontmatter.timeline} · {frontmatter.team}
        </p>
        <div className={styles.tags}>
          <StatusTag status={project.status} />
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer" className={styles.live}>
              try it live <span aria-hidden="true">→</span>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          )}
        </div>
        <div className={styles.hero} role="img" aria-label={frontmatter.heroAlt}>
          [{frontmatter.heroAlt}]
        </div>
        <p className={styles.eyebrow}>{project.title}</p>
        <h1 className={styles.title}>{frontmatter.claim}</h1>
      </header>

      <div className={styles.layout}>
        {/* sticky section nav (paper tabs) arrives in a later feature */}
        <aside className={styles.sidebar} aria-hidden="true" />
        <div className={styles.body}>
          <Content />
        </div>
      </div>

      {next && (
        <nav className={styles.next} aria-label="next case study">
          <Link href={`/work/${next.slug}`} className={styles.nextCard}>
            <span className={styles.eyebrow}>next case study →</span>
            <span className={styles.nextTitle}>{next.title}</span>
            <span>{next.summary}</span>
          </Link>
        </nav>
      )}
    </article>
  );
}
