import { Bullet } from "./Bullet";
import styles from "./CountdownClock.module.css";

// Amber platform-clock panel: a title and a list of rows.
//
// rows: [{ id, label, value, week?, highlight?, blink? }]
//   week       optional; shows that week's bullet at the start of the row
//   highlight  brighter amber, for the current item
//   blink      makes `value` blink (e.g. "NOW"); off for reduced motion
export function CountdownClock({ title, rows }) {
  return (
    <section className={styles.clock} aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      <ol className={styles.rows}>
        {rows.map((row) => (
          <li key={row.id} className={`${styles.row} ${row.highlight ? styles.highlight : ""}`}>
            <span className={styles.bullet}>
              {row.week !== undefined && <Bullet week={row.week} size={24} />}
            </span>
            <span className={styles.label}>{row.label}</span>
            <span className={`${styles.value} ${row.blink ? styles.blink : ""}`}>{row.value}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
