import { SiteNav } from "../../components/SiteNav";
import { GAMES } from "../../../../data/games";
import { gamesNewestFirst, paletteFor } from "../../data/palettes";
import { HeroTile } from "./HeroTile";
import { GameGrid } from "./GameGrid";
import styles from "./HomePage.module.css";

export function HomePage() {
  const games = gamesNewestFirst(GAMES);
  const latest = games[0];

  return (
    // The page takes this week's palette, so the nav and hero match the
    // newest issue, but the CSS keeps the core ink background regardless.
    <div className={styles.page} data-palette={paletteFor(latest)}>
      <title>hamguin.click · A Game a Week</title>
      <SiteNav />
      <main className={styles.main}>
        <HeroTile game={latest} />
        <GameGrid games={games} />
      </main>
    </div>
  );
}
