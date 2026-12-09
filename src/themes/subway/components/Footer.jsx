import { COPYRIGHT_YEAR, GITHUB_URL, GITHUB_USERNAME, SITE_NAME } from "../../../config";
import { SignCard } from "./SignCard";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <SignCard as="footer" className={styles.footer}>
      <span className={styles.badge} aria-hidden="true">
        GH
      </span>
      <div className={styles.source}>
        <p className={styles.heading}>Source code on GitHub</p>
        <a href={GITHUB_URL} className={styles.link}>
          github.com/{GITHUB_USERNAME}
        </a>
      </div>
      <p className={styles.copyright}>
        © {COPYRIGHT_YEAR} {SITE_NAME}
      </p>
    </SignCard>
  );
}
