import { twoDigits } from "../../../../lib/format";
import { etaLabel, formatDay } from "../../../../data/schedule";
import { Bullet } from "../../components/Bullet";
import { Button } from "../../components/Button";
import { StationPage } from "../StationPage";
import styles from "./ComingSoon.module.css";

// Placeholder page for a game that's announced but not released yet.
export function ComingSoon({ game }) {
  const day = formatDay(game.releaseDate);
  const eta = etaLabel(game.releaseDate, new Date());
  const late = eta === "DELAYED";

  return (
    <StationPage pageTitle={`Week ${twoDigits(game.week)} · ${game.title}`}>
      <p className="mono-label">{late ? "Delayed" : "Not in service yet"}</p>
      <div className={styles.titleRow}>
        <Bullet week={game.week} size={56} />
        <h1 className={styles.title}>{game.title}</h1>
      </div>
      <p className={styles.lead}>This station doesn't exist yet.</p>
      <p>{game.blurb}</p>
      <hr className={styles.divider} />
      <p className={`mono-label ${styles.eta}`}>
        {late ? `Was due ${day} · running late` : `Opens ${day} · in ${eta.toLowerCase()}`}
      </p>
      <Button variant="white" to="/">
        All games
      </Button>
    </StationPage>
  );
}
