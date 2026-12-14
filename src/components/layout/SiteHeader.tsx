import { NavLinks } from "./NavLinks";
import { Wordmark } from "./Wordmark";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={`container ${styles.header}`}>
      <div className={styles.bar}>
        <Wordmark />
        <nav aria-label="main">
          <NavLinks />
        </nav>
      </div>
      <p className={styles.volume}>vol. 01 / portfolio</p>
    </header>
  );
}
