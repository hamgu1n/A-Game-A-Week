import { useState } from "react";
import { useParams } from "react-router";
import { PillButton } from "../../components/PillButton";
import { getGameBySlug } from "../../data/games";
import { paletteFor } from "../../data/palettes";
import { twoDigits } from "../../lib/format";
import { SIZE } from "../../games/01-3d-tic-tac-toe/logic";
import { NotFound } from "../NotFound";
import { GameLayout } from "./GameLayout";
import { GameTopBar } from "./GameTopBar";
import { Stage } from "./Stage";
import { StatusCard } from "./StatusCard";
import { ScoreCard } from "./ScoreCard";
import { LayersCard } from "./LayersCard";
import { PLACEHOLDER } from "./placeholderState";
import styles from "./GamePage.module.css";

// Route component for /games/:slug. Everything shown comes from PLACEHOLDER
// for now. The toggles and sound button only flip their own on/off look.
export function GamePage() {
  const { slug } = useParams();
  const game = getGameBySlug(slug);

  // Hooks must run on every render, so they come before the early return.
  const [toggles, setToggles] = useState(PLACEHOLDER.toggles);
  const [soundOn, setSoundOn] = useState(true);

  if (!game) return <NotFound />;

  function handleToggle(id) {
    setToggles((current) =>
      current.map((t) => (t.id === id ? { ...t, pressed: !t.pressed } : t)),
    );
  }

  return (
    <GameLayout
      palette={paletteFor(game)}
      topBar={
        <>
          <title>{`Week ${twoDigits(game.week)} · ${game.title} · hamguin.click`}</title>
          <GameTopBar
            game={game}
            soundOn={soundOn}
            onToggleSound={() => setSoundOn((on) => !on)}
          />
        </>
      }
      stage={
        <Stage label={PLACEHOLDER.stageLabel} toggles={toggles} onToggle={handleToggle}>
          {/* ===== YOUR GAME GOES HERE, e.g. <Game /> ===== */}
        </Stage>
      }
      sidebar={
        <>
          <StatusCard {...PLACEHOLDER.status} />
          <ScoreCard {...PLACEHOLDER.score} />
          <LayersCard
            board={PLACEHOLDER.board}
            size={SIZE}
            highlighted={PLACEHOLDER.winningLine}
          />
          <div className={styles.actions}>
            <PillButton>
              Play again <span aria-hidden="true">▶</span>
            </PillButton>
            <PillButton variant="outline" to="/">
              All games
            </PillButton>
          </div>
        </>
      }
    />
  );
}
