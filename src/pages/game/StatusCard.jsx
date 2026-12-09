import { Tile } from "../../components/Tile";
import styles from "./StatusCard.module.css";

// label:  small mono line, e.g. "Move 7 · Game over"
// title:  big status, e.g. "X wins" (CSS uppercases it, so pass normal case)
// detail: one short sentence
export function StatusCard({ label, title, detail }) {
  return (
    // role="status" makes screen readers announce changes to this card
    // (politely, after whatever they're currently reading).
    <Tile tone="hero" className={styles.card} role="status">
      <p className="mono-label">{label}</p>
      <p className={styles.title}>{title}</p>
      <p className={styles.detail}>{detail}</p>
    </Tile>
  );
}
