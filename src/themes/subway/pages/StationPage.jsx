import { Link } from "react-router";
import logo from "../../../assets/logo.svg";
import { SITE_NAME } from "../../../config";
import { SignCard } from "../components/SignCard";
import { Train } from "../components/Train";
import styles from "./StationPage.module.css";

// Shared layout for simple "station" pages (404, coming soon): the logo,
// then one centred sign, then a train passing by. Pages pass the sign's
// contents as children.
//
// pageTitle: the browser tab title
export function StationPage({ pageTitle, children }) {
  return (
    <main className={styles.page}>
      <title>{`${pageTitle} · ${SITE_NAME}`}</title>
      <div className={styles.stack}>
        {/* The light-background logo: these pages have no black header. */}
        <Link to="/">
          <img src={logo} alt={SITE_NAME} className={styles.logo} />
        </Link>
        <SignCard className={styles.sign}>{children}</SignCard>
        <Train />
      </div>
    </main>
  );
}
