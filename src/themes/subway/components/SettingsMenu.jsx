import { useId, useState } from "react";
import {
  THEMES,
  getTheme,
  isHighContrast,
  setHighContrast,
  setTheme,
  setTickerOn,
} from "../preferences";
import { useShowTicker } from "../useShowTicker";
import styles from "./SettingsMenu.module.css";

const THEME_LABELS = { system: "System", light: "Light", dark: "Dark" };

// Gear button that opens a small menu with the theme choice, the
// high-contrast switch, and the homepage ticker switch.
//
// Uses the browser's built-in popover (the `popover` attribute plus
// `popoverTarget` on the button): clicking outside or pressing Esc closes
// it, and it renders above everything else, with no open/closed state or
// click-outside code here.
export function SettingsMenu() {
  const id = useId(); // unique id per instance, links the button to its menu
  const [high, setHigh] = useState(isHighContrast);
  const [theme, setThemeState] = useState(getTheme);
  // Not useState: the ticker's own ✕ can also change this, and the hook
  // keeps the checkbox in step when it does.
  const showTicker = useShowTicker();

  function handleContrastChange(event) {
    setHighContrast(event.target.checked);
    setHigh(event.target.checked);
  }

  function handleThemeChange(event) {
    setTheme(event.target.value);
    setThemeState(event.target.value);
  }

  return (
    <>
      {/* Icon-only button. The visually hidden text gives it its name for
          screen readers; title shows the same word as a tooltip on hover. */}
      <button type="button" popoverTarget={id} className={styles.gear} title="Settings">
        <GearIcon />
        <span className="visually-hidden">Settings</span>
      </button>
      <div id={id} popover="auto" className={styles.menu}>
        <p className={`mono-label ${styles.heading}`}>Settings</p>

        {/* fieldset + legend groups the radios, so screen readers announce
            "Theme" along with each option. */}
        <fieldset className={styles.themes}>
          <legend className={styles.legend}>Theme</legend>
          <div className={styles.segmented}>
            {THEMES.map((value) => (
              <label key={value} className={styles.segment}>
                <input
                  type="radio"
                  name={`${id}-theme`}
                  value={value}
                  checked={theme === value}
                  onChange={handleThemeChange}
                />
                <span>{THEME_LABELS[value]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={styles.option}>
          <input type="checkbox" checked={high} onChange={handleContrastChange} />
          <span>
            <strong>High contrast</strong>
            <span className={styles.hint}>Darker text and outlines where colours are faint.</span>
          </span>
        </label>

        <label className={styles.option}>
          <input
            type="checkbox"
            checked={showTicker}
            onChange={(event) => setTickerOn(event.target.checked)}
          />
          <span>
            <strong>Ticker</strong>
            <span className={styles.hint}>The scrolling updates strip on the homepage.</span>
          </span>
        </label>
      </div>
    </>
  );
}

// Gear outline from Feather Icons (MIT licence, feathericons.com).
// stroke="currentColor" draws it in the surrounding text colour, so it's
// white in the black header with no colour set here.
function GearIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}
