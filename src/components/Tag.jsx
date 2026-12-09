import styles from "./Tag.module.css";

// Small pill label, e.g. "WEEK 01". Not interactive.
export function Tag({ children }) {
  return <span className={`mono-label ${styles.tag}`}>{children}</span>;
}
