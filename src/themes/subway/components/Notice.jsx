import styles from "./Notice.module.css";

// Yellow "service change" box for announcements and tips.
export function Notice({ label, children }) {
  return (
    <aside className={styles.notice}>
      <p className={`mono-label ${styles.label}`}>{label}</p>
      <p>{children}</p>
    </aside>
  );
}
