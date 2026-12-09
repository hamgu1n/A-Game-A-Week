import { Suspense } from "react";
import { useParams } from "react-router";
import { getGameBySlug } from "../../../../data/games";
import { NotFound } from "../NotFound";
import styles from "./GamePage.module.css";

// Route component for /games/:slug. Finds the game and renders its own page
// (each game builds its page from GameLayout and the shared components).
export function GamePage() {
  const { slug } = useParams();
  const game = getGameBySlug(slug);

  // Unknown slug, or a game that isn't released yet.
  if (!game?.Page) return <NotFound />;

  const { Page } = game;

  return (
    // Suspense shows the fallback while the lazily loaded game code downloads.
    <Suspense fallback={<p className={`mono-label ${styles.loading}`}>Train arriving…</p>}>
      <Page game={game} />
    </Suspense>
  );
}
