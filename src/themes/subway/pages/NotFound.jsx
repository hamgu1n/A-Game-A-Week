import { Link } from "react-router";
import logo from "../../../assets/logo.svg";
import { SITE_NAME } from "../../../config";
import { Button } from "../components/Button";
import { SignCard } from "../components/SignCard";
import styles from "./NotFound.module.css";

export function NotFound() {
  return (
    <main className={styles.page}>
      <title>{`Not found · ${SITE_NAME}`}</title>
      <div className={styles.stack}>
        {/* The light-background logo: this page has no black header. */}
        <Link to="/">
          <img src={logo} alt={SITE_NAME} className={styles.logo} />
        </Link>
        <SignCard className={styles.sign}>
          <p className="mono-label">404 · Not in service</p>
          <h1 className={styles.title}>This stop doesn't exist yet.</h1>
          <Button variant="white" to="/">
            All games
          </Button>
        </SignCard>
      </div>
    </main>
  );
}
