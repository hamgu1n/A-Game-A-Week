import { Panel } from "../../components/Panel";
import { ToggleButton } from "../../components/ToggleButton";
import styles from "./Stage.module.css";

// The white panel the game lives in. The game goes in as `children` and
// fills the whole panel; the label, toggles and hint float on top of it.
//
// label:    small grey text, top-left
// hint:     small grey text, bottom-right
// toggles sit top-right on desktop and along the bottom on phones
// toggles:  [{ id, label, pressed, disabled? }]
// onToggle: called with a toggle's id when it's clicked
export function Stage({ label, hint, toggles = [], onToggle, children }) {
  return (
    <Panel as="section" className={styles.stage} aria-label={label}>
      <div className={styles.slot}>{children ?? <EmptySlot />}</div>

      {/* Desktop: one row across the top, label left and toggles right,
          where they're in view without scrolling. Phones: the CSS moves the
          toggles to the bottom, within thumb reach. */}
      <div className={styles.top}>
        <p className={`mono-label ${styles.label}`}>{label}</p>
        <div className={styles.toggles}>
          {toggles.map((toggle) => (
            <ToggleButton
              key={toggle.id}
              pressed={toggle.pressed}
              disabled={toggle.disabled}
              onClick={() => onToggle?.(toggle.id)}
            >
              {toggle.label}
            </ToggleButton>
          ))}
        </div>
      </div>

      {hint && <p className={`mono-label ${styles.hint}`}>{hint}</p>}
    </Panel>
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
