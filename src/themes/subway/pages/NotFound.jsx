import { Button } from "../components/Button";
import { StationPage } from "./StationPage";
import styles from "./NotFound.module.css";

export function NotFound() {
  return (
    <StationPage pageTitle="Not found">
      <p className="mono-label">404 · Not in service</p>
      <h1 className={styles.title}>This stop doesn't exist yet.</h1>
      <Button variant="white" to="/">
        All games
      </Button>
    </StationPage>
  );
}
