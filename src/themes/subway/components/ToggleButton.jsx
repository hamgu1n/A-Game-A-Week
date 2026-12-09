import styles from "./ToggleButton.module.css";

// Outlined on/off button; filled when on. aria-pressed tells screen readers
// it's a toggle and whether it's on, and the CSS styles the "on" look from
// that same attribute, so what you see and what's announced always match.
export function ToggleButton({ pressed, onClick, disabled = false, children }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      disabled={disabled}
      className={styles.toggle}
    >
      {children}
    </button>
  );
}
