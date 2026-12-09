import { useId, useState } from "react";
import { isHighContrast, setHighContrast } from "../contrast";
import styles from "./SettingsMenu.module.css";

// "Settings" button that opens a small menu with the high-contrast switch.
//
// Uses the browser's built-in popover (the `popover` attribute plus
// `popoverTarget` on the button): clicking outside or pressing Esc closes
// it, and it renders above everything else, with no open/closed state or
// click-outside code here.
export function SettingsMenu() {
  const id = useId(); // unique id per instance, links the button to its menu
  const [high, setHigh] = useState(isHighContrast);

  function handleChange(event) {
    setHighContrast(event.target.checked);
    setHigh(event.target.checked);
  }

  return (
    <>
      <button type="button" popoverTarget={id}>
        Settings
      </button>
      <div id={id} popover="auto" className={styles.menu}>
        <p className={`mono-label ${styles.heading}`}>Settings</p>
        <label className={styles.option}>
          <input type="checkbox" checked={high} onChange={handleChange} />
          <span>
            <strong>High contrast</strong>
            <span className={styles.hint}>Darker text and outlines where colours are faint.</span>
          </span>
        </label>
      </div>
    </>
  );
}
