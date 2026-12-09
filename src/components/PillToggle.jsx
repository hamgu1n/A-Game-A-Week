import styles from "./PillToggle.module.css";

// An on/off pill. aria-pressed tells screen readers it's a toggle and whether
// it's on, so the label stays the same ("Rotate") instead of changing text.
// The CSS styles the "on" look from that same attribute, so the visual
// state and the accessible state can't disagree.
export function PillToggle({ pressed, onClick, className = "", children }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`${styles.toggle} ${className}`}
    >
      {children}
    </button>
  );
}
