import type { MDXComponents } from "mdx/types";
import { Callout, Figure, Reframe, Section, Table } from "@/components/case-study/MdxBlocks";
import { LayerNote } from "@/components/layers/LayerNote";
import { PencilNote } from "@/components/pencil/PencilNote";
import styles from "@/components/case-study/prose.module.css";

// Required by @next/mdx in the App Router. Maps markdown output to styled elements
// and registers the custom blocks so MDX files can use them without imports.
const components: MDXComponents = {
  h2: (props) => <h2 className={styles.h2} {...props} />,
  h3: (props) => <h3 className={styles.h3} {...props} />,
  p: (props) => <p className={styles.p} {...props} />,
  ul: (props) => <ul className={styles.list} {...props} />,
  ol: (props) => <ol className={styles.ol} {...props} />,
  blockquote: (props) => <blockquote className={styles.quote} {...props} />,
  pre: (props) => <pre className={styles.pre} {...props} />,
  code: (props) => <code className={styles.code} {...props} />,
  Section,
  Callout,
  Reframe,
  Figure,
  Table,
  LayerNote,
  PencilNote,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
