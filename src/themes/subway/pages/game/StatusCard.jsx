import { SignCard } from "../../components/SignCard";
import styles from "./StatusCard.module.css";

// label:       small mono line, e.g. "Move 11 · Game over"
// title:       big status, e.g. "Orange wins"
// detail:      one short sentence
// sphereColor: optional CSS colour for the shaded sphere icon (the winner's
//              or current player's colour); no icon when left out
export function StatusCard({ label, title, detail, sphereColor }) {
  return (
    // role="status" makes screen readers announce changes to this card
    // (politely, after whatever they're currently reading).
    <SignCard className={styles.card} role="status">
      <p className="mono-label">{label}</p>
      <div className={styles.titleRow}>
        {sphereColor && (
          <span
            className={styles.sphere}
            style={{ "--sphere": sphereColor }}
            aria-hidden="true"
          />
        )}
        <p className={styles.title}>{title}</p>
      </div>
      <p className={styles.detail}>{detail}</p>
    </SignCard>
  );
}
