import { Link } from "react-router";
import { parseDate } from "../../../../data/schedule";
import { Bullet } from "../../components/Bullet";
import { SignCard } from "../../components/SignCard";
import styles from "./GameCard.module.css";

// Small sign for one game, linking to its page: the game itself if it's
// released, or its "coming soon" page if not.
export function GameCard({ game }) {
  const released = game.status === "released";
  const date = parseDate(game.releaseDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <SignCard as={Link} to={`/games/${game.slug}`} className={styles.card}>
      <Bullet week={game.week} size={32} />
      <h3 className={styles.title}>{game.title}</h3>
      <p className={`mono-label ${styles.status}`}>
        {released ? `In service · ${date}` : `Coming soon · ${date}`}
      </p>
      <span className={styles.arrow} aria-hidden="true">
        →
      </span>
    </SignCard>
  );
}
