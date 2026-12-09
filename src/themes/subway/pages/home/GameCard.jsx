import { Link } from "react-router";
import { parseDate } from "../../../../data/schedule";
import { Bullet } from "../../components/Bullet";
import { SignCard } from "../../components/SignCard";
import styles from "./GameCard.module.css";

// Small sign for one game. Released games link to their page and get the
// arrow; upcoming ones are plain cards, since there's nothing to open yet.
export function GameCard({ game }) {
  const released = game.status === "released";
  const date = parseDate(game.releaseDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  const content = (
    <>
      <Bullet week={game.week} size={32} />
      <h3 className={styles.title}>{game.title}</h3>
      <p className={`mono-label ${styles.status}`}>
        {released ? `In service · ${date}` : `Coming soon · ${date}`}
      </p>
      {released && (
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  return released ? (
    <SignCard as={Link} to={`/games/${game.slug}`} className={`${styles.card} ${styles.link}`}>
      {content}
    </SignCard>
  ) : (
    <SignCard className={styles.card}>{content}</SignCard>
  );
}
