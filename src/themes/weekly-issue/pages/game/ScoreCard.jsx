import { Tile } from "../../components/Tile";
import { twoDigits } from "../../../../lib/format";
import styles from "./ScoreCard.module.css";

// left / right: { name, mark, score }, e.g. { name: "You", mark: "X", score: 3 }
export function ScoreCard({ left, right }) {
  return (
    <Tile tone="accent" className={styles.card}>
      <h2 className="visually-hidden">Score</h2>
      <p className={styles.line}>
        <span className={styles.side}>
          {left.name} · {left.mark}
        </span>
        <span className={styles.digits}>
          {twoDigits(left.score)} : {twoDigits(right.score)}
        </span>
        <span className={styles.side}>
          {right.name} · {right.mark}
        </span>
      </p>
    </Tile>
  );
}
