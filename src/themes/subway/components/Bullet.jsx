import { twoDigits } from "../../../lib/format";
import { lineForWeek } from "../lineColors";
import styles from "./Bullet.module.css";

// Round "line bullet" holding the week number. The colour comes from the
// week's place in the line-colour cycle.
//
// The colours are set inline from tokens (var(--line-red) etc.) because the
// line name is only known at runtime. They're still tokens, not raw hex.
export function Bullet({ week, size = 32 }) {
  const line = lineForWeek(week);

  return (
    <span
      className={styles.bullet}
      style={{
        "--bullet-size": `${size}px`,
        background: `var(--line-${line})`,
        color: `var(--line-${line}-text)`,
      }}
    >
      <span className="visually-hidden">Week </span>
      {twoDigits(week)}
    </span>
  );
}
