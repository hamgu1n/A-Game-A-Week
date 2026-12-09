import { Link } from "react-router";
import { PillButton } from "../../components/PillButton";
import { PillToggle } from "../../components/PillToggle";
import { Tag } from "../../components/Tag";
import { twoDigits } from "../../../../lib/format";
import styles from "./GameTopBar.module.css";

export function GameTopBar({ game, soundOn, onToggleSound, onOpenRules }) {
  return (
    <header className={styles.bar}>
      <Link to="/" className={styles.back}>
        <span aria-hidden="true">←</span> hamguin.click
      </Link>

      <div className={styles.center}>
        <Tag>Week {twoDigits(game.week)}</Tag>
        <h1 className={styles.title}>{game.title}</h1>
      </div>

      <div className={styles.actions}>
        <PillButton variant="outline" onClick={onOpenRules}>
          Rules
        </PillButton>
        <PillToggle pressed={soundOn} onClick={onToggleSound}>
          <span aria-hidden="true">♪</span> Sound
        </PillToggle>
      </div>
    </header>
  );
}
