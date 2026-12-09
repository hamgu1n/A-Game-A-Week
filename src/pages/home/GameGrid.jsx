import { GameCard } from "./GameCard";
import styles from "./GameGrid.module.css";

export function GameGrid({ games }) {
  return (
    // id="games" is the target of the nav's "games" link.
    <section id="games" className={styles.section} aria-labelledby="games-heading">
      <h2 id="games-heading" className={`mono-label ${styles.heading}`}>
        All issues
      </h2>
      <ul className={styles.grid}>
        {games.map((game) => (
          <li key={game.slug}>
            <GameCard game={game} />
          </li>
        ))}
      </ul>
    </section>
  );
}
