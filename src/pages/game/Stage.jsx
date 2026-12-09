import { PillToggle } from "../../components/PillToggle";
import styles from "./Stage.module.css";

// The raised panel the game lives in. The game goes in as `children` and
// fills the whole panel. The label and toggle row float on top of it.
//
// toggles:  [{ id, label, pressed }]
// onToggle: called with the toggle's id when it's clicked
export function Stage({ label, toggles = [], onToggle, children }) {
  return (
    <section className={styles.stage} aria-label={label}>
      <div className={styles.slot}>{children ?? <EmptySlot />}</div>

      <p className={`mono-label ${styles.label}`}>{label}</p>

      {toggles.length > 0 && (
        <div className={styles.toggles}>
          {toggles.map((toggle) => (
            <PillToggle
              key={toggle.id}
              pressed={toggle.pressed}
              onClick={() => onToggle?.(toggle.id)}
            >
              {toggle.label}
            </PillToggle>
          ))}
        </div>
      )}
    </section>
  );
}

// Shown until a game is passed in, so the empty space is obvious.
function EmptySlot() {
  return (
    <div className={styles.empty}>
      <p className="mono-label">Game slot</p>
      <p>
        Pass your game as children: <code>&lt;Stage&gt;&lt;YourGame /&gt;&lt;/Stage&gt;</code>
      </p>
    </div>
  );
}
