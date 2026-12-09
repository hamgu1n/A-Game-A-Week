import { LINE_NAMES } from "../lineColors";
import styles from "./ColorStripe.module.css";

// Nine equal segments, one per line colour. Pure decoration, so it's
// hidden from screen readers.
export function ColorStripe() {
  return (
    <div className={styles.stripe} aria-hidden="true">
      {LINE_NAMES.map((line) => (
        <span key={line} style={{ background: `var(--line-${line})` }} />
      ))}
    </div>
  );
}
