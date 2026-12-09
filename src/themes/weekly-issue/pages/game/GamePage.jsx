import { Suspense } from "react";
import { useParams } from "react-router";
import { getGameBySlug } from "../../../../data/games";
import { paletteFor } from "../../data/palettes";
import { NotFound } from "../NotFound";
import styles from "./GamePage.module.css";

// Route component for /games/:slug. Finds the game and renders its own page.
// Each game builds its page from GameLayout and the shared cards.
export function GamePage() {
  const { slug } = useParams();
  const game = getGameBySlug(slug);

  if (!game) return <NotFound />;

  const { Page } = game;

  return (
    // Suspense shows the fallback while the lazily loaded game code downloads.
    <Suspense fallback={<Loading palette={paletteFor(game)} />}>
      <Page game={game} />
    </Suspense>
  );
}

function Loading({ palette }) {
  return (
    <div className={styles.loading} data-palette={palette}>
      <p className="mono-label">Loading…</p>
    </div>
  );
}
