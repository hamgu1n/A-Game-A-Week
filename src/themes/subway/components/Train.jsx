import styles from "./Train.module.css";

// A subway car that rolls along a rail and straight past, since this stop
// doesn't exist. Decorative only, so it's hidden from screen readers.
// Colours come from CSS classes (SVG fill can't take var() as a plain
// attribute, but it can in CSS).
export function Train() {
  return (
    <div className={styles.track} aria-hidden="true">
      <svg className={styles.train} viewBox="0 0 160 40" width="160" height="40">
        <rect className={styles.body} x="2" y="4" width="156" height="28" rx="6" />
        <rect className={styles.stripe} x="2" y="22" width="156" height="3" />
        {[14, 38, 62, 86].map((x) => (
          <rect key={x} className={styles.window} x={x} y="9" width="16" height="9" rx="2" />
        ))}
        <circle className={styles.bullet} cx="120" cy="13.5" r="5" />
        <rect className={styles.window} x="140" y="9" width="12" height="11" rx="2" />
        <circle className={styles.light} cx="155" cy="27" r="1.6" />
        {[24, 44, 116, 136].map((cx) => (
          <circle key={cx} className={styles.wheel} cx={cx} cy="34" r="4" />
        ))}
      </svg>
      <div className={styles.rail} />
    </div>
  );
}
