import { Link } from "react-router";
import { Tile } from "./Tile";
import styles from "./SiteNav.module.css";

// Homepage nav bar. "games" is a plain #anchor (scrolls to the grid on this
// page); "about" is a route that doesn't exist yet.
export function SiteNav() {
  return (
    <Tile as="nav" tone="nav" className={styles.nav} aria-label="Main">
      <Link to="/" className={styles.brand}>
        hamguin.click
      </Link>
      <div className={styles.links}>
        <a href="#games">games</a>
        <span aria-hidden="true">·</span>
        <Link to="/about">about</Link>
      </div>
    </Tile>
  );
}
