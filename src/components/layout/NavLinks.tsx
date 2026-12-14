"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/site";
import styles from "./SiteHeader.module.css";

// Client-only so it can mark the current page with aria-current.
export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul role="list" className={styles.links}>
      {navItems.map(({ label, href }) => {
        const isCurrent = href.startsWith("/") && !href.includes("#") && pathname.startsWith(href);
        return (
          <li key={label}>
            <Link
              href={href}
              className={styles.link}
              aria-current={isCurrent ? "page" : undefined}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
