import { Tile } from "../../components/Tile";
import { PillButton } from "../../components/PillButton";
import { paletteFor } from "../../data/palettes";
import { twoDigits } from "../../../../lib/format";
import styles from "./HeroTile.module.css";

// Big hero block for the newest game, in that game's own palette.
export function HeroTile({ game }) {
  return (
    <Tile
      as="section"
      tone="hero"
      className={styles.hero}
      data-palette={paletteFor(game)}
      aria-labelledby="hero-title"
    >
      <p className={`mono-label ${styles.label}`}>This week</p>
      <p className={styles.number}>{twoDigits(game.week)}</p>
      <div className={styles.body}>
        <h1 id="hero-title" className={styles.title}>
          {game.title}
        </h1>
        <p className={styles.blurb}>{game.blurb}</p>
        <PillButton to={`/games/${game.slug}`}>
          {/* aria-hidden: screen readers would read ▶ as "black right-pointing triangle" */}
          Play <span aria-hidden="true">▶</span>
        </PillButton>
      </div>
    </Tile>
  );
}
