import { Link } from "react-router";
// Importing an asset gives its final URL. Vite copies the file into the
// build with a content hash in the name, so browsers can cache it forever
// and still get the new version when the file changes.
import logoOnDark from "../../../../assets/logo-on-dark.svg";
import { SHOW_DEV_PAGES, SITE_NAME } from "../../../../config";
import { GAMES } from "../../../../data/games";
import { currentGame, etaLabel, formatDay, upcomingGames } from "../../../../data/schedule";
import { CountdownClock } from "../../components/CountdownClock";
import { BottomDock } from "../../components/BottomDock";
import { Notice } from "../../components/Notice";
import { SignHeader } from "../../components/SignHeader";
import { GameGrid } from "./GameGrid";
import { HeroSign } from "./HeroSign";
import styles from "./HomePage.module.css";

// The current game plus everything upcoming, up to a whole 10-game season.
// The cap keeps the clock from growing without limit if the list gets long.
const CLOCK_ROWS = 10;

export function HomePage() {
  const today = new Date();
  const current = currentGame(GAMES);
  const upcoming = upcomingGames(GAMES);
  const next = upcoming[0];
  // Every game except the one in the hero, in week order.
  const others = GAMES.filter((g) => g !== current).sort((a, b) => a.week - b.week);

  const clockRows = [
    current && {
      id: current.slug,
      week: current.week,
      label: current.title,
      value: "NOW",
      highlight: true,
    },
    ...upcoming.map((g) => ({
      id: g.slug,
      week: g.week,
      label: g.title,
      value: etaLabel(g.releaseDate, today),
    })),
  ]
    .filter(Boolean) // drops the `current` slot if nothing is released yet
    .slice(0, CLOCK_ROWS);

  return (
    <div className={styles.page}>
      <title>{`${SITE_NAME} · A Game a Week`}</title>
      <SignHeader
        start={
          <Link to="/" className={styles.brand}>
            {/* The alt text is the link's accessible name. */}
            <img src={logoOnDark} alt={SITE_NAME} className={styles.logo} />
          </Link>
        }
        end={
          <nav aria-label="Main" className={styles.nav}>
            <a href="#games">Games</a>
            <Link to="/about">About</Link>
            <Link to="/devlog">Devlog</Link>
            {SHOW_DEV_PAGES && <Link to="/components">Components</Link>}
          </nav>
        }
      />

      <main className={styles.main}>
        <div className={styles.primary}>
          {current && <HeroSign game={current} />}
          <GameGrid games={others} />
        </div>

        <div className={styles.secondary}>
          <CountdownClock title="Next releases / ETA" rows={clockRows} />
          {next && (
            <Notice label="Service change">
              New games every week. Next stop: <strong>{next.title}</strong> on{" "}
              {formatDay(next.releaseDate)}.
            </Notice>
          )}
        </div>
      </main>

      <BottomDock ticker />
    </div>
  );
}
