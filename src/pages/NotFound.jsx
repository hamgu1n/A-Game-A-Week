import { PillButton } from "../components/PillButton";
import styles from "./NotFound.module.css";

export function NotFound() {
  return (
    <main className={styles.page}>
      <title>Not found · hamguin.click</title>
      <p className="mono-label">404</p>
      <h1 className={styles.title}>No issue here</h1>
      <PillButton variant="outline" to="/">
        All games
      </PillButton>
    </main>
  );
}
