import { Link } from "react-router";
import { Tile } from "../../components/Tile";
import { paletteFor } from "../../data/palettes";
import { twoDigits } from "../../../../lib/format";
import styles from "./GameCard.module.css";

// One card in the grid. It sets its OWN data-palette, which overrides the
// page's palette for everything inside the card, so cards from different
// weeks form a collage of colours.
export function GameCard({ game }) {
  return (
    <Tile
      as={Link}
      to={`/games/${game.slug}`}
      tone="hero"
      className={styles.card}
      data-palette={paletteFor(game)}
    >
      <span className="mono-label">Week {twoDigits(game.week)}</span>
      <span className={styles.number} aria-hidden="true">
        {twoDigits(game.week)}
      </span>
      <h3 className={styles.title}>{game.title}</h3>
      <p className={styles.blurb}>{game.blurb}</p>
    </Tile>
  );
}
