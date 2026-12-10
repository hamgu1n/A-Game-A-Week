import { useState } from "react";
import styles from "./Ticker.module.css";

// Amber LED-style strip with messages scrolling right to left.
//
// messages: array of strings
// onClose:  optional; adds a ✕ on the right that calls it
//
// Accessibility: moving content that runs for more than 5 seconds needs a
// way to stop it (WCAG 2.2.2), hence the pause button. It also pauses on
// hover and keyboard focus, and doesn't move at all when the OS "reduce
// motion" setting is on.
export function Ticker({ messages, onClose }) {
  const [paused, setPaused] = useState(false);

  // Scroll speed stays roughly constant however much text there is:
  // more characters = a longer loop. Raise this to slow the ticker down.
  const SECONDS_PER_CHARACTER = 0.32;
  const characters = messages.join("").length;
  const duration = Math.max(30, characters * SECONDS_PER_CHARACTER);

  return (
    <section className={styles.ticker} aria-label="Service updates" data-paused={paused}>
      <button
        type="button"
        className={styles.pause}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
        <span className="visually-hidden">Pause ticker</span>
      </button>

      <div className={styles.viewport}>
        {/* Two identical copies side by side. The animation slides the pair
            left by exactly one copy's width (-50%), then jumps back to the
            start. At that moment copy 2 sits exactly where copy 1 began, so
            the jump can't be seen and the loop looks endless. */}
        <div className={styles.track} style={{ "--duration": `${duration}s` }}>
          <MessageList messages={messages} />
          <MessageList messages={messages} copy />
        </div>
      </div>

      {onClose && (
        <button type="button" className={styles.close} onClick={onClose}>
          <span aria-hidden="true">✕</span>
          <span className="visually-hidden">Hide ticker</span>
        </button>
      )}
    </section>
  );
}

// `copy` marks the duplicate: hidden from screen readers so they read the
// messages once, and hidden entirely when motion is reduced.
function MessageList({ messages, copy = false }) {
  return (
    <ul className={copy ? `${styles.list} ${styles.copy}` : styles.list} aria-hidden={copy || undefined}>
      {messages.map((message) => (
        <li key={message} className={styles.item}>
          {message}
        </li>
      ))}
    </ul>
  );
}
