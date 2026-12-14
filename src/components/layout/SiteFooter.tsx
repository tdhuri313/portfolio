import { contactLinks } from "@/data/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer id="say-hi" className={`container ${styles.footer}`}>
      <div className={styles.row}>
        <p className={styles.tagline}>designed in figma, built in vs code, fueled by café lattes.</p>
        <div>
          <h2 className={styles.heading}>that&rsquo;s the bottom. say hi?</h2>
          <ul role="list" className={styles.links}>
            <li>
              <a href={contactLinks.email}>email</a>
            </li>
            <li>
              <a href={contactLinks.linkedin} target="_blank" rel="noreferrer">
                linkedin <span aria-hidden="true">↗</span>
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={contactLinks.github} target="_blank" rel="noreferrer">
                github <span aria-hidden="true">↗</span>
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={contactLinks.resume}>resume</a>
            </li>
          </ul>
        </div>
      </div>
      <p className={styles.signoff}>tanvi dhuri — built in layers.</p>
    </footer>
  );
}
