import { Bullet } from "../../components/Bullet";
import { Button } from "../../components/Button";
import { SignCard } from "../../components/SignCard";
import styles from "./HeroSign.module.css";

// Big sign for this week's game.
export function HeroSign({ game }) {
  return (
    <SignCard as="section" className={styles.hero} aria-labelledby="hero-title">
      <p className="mono-label">Now boarding · This week</p>
      <div className={styles.titleRow}>
        <Bullet week={game.week} size={64} />
        <h1 id="hero-title" className={styles.title}>
          {game.title}
        </h1>
      </div>
      <hr className={styles.divider} />
      <p>{game.blurb}</p>
      <Button variant="white" to={`/games/${game.slug}`} className={styles.play}>
        {/* aria-hidden: screen readers would read the arrow aloud */}
        Play <span aria-hidden="true">→</span>
      </Button>
    </SignCard>
  );
}
