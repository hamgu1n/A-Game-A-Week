import { useReducer, useState } from "react";
import { PillButton } from "../components/PillButton";
import { paletteFor } from "../data/palettes";
import { twoDigits } from "../../../lib/format";
import { GameLayout } from "../pages/game/GameLayout";
import { GameTopBar } from "../pages/game/GameTopBar";
import { Stage } from "../pages/game/Stage";
import { StatusCard } from "../pages/game/StatusCard";
import { ScoreCard } from "../pages/game/ScoreCard";
import { LayersCard } from "../pages/game/LayersCard";
import Game from "../../../games/01-3d-tic-tac-toe/Game";
import { SIZE } from "../../../games/01-3d-tic-tac-toe/logic";
import { PLAYERS } from "../../../games/01-3d-tic-tac-toe/player";
import { describeBoard, initialSession, sessionReducer } from "../../../games/01-3d-tic-tac-toe/session";
import styles from "./TicTacToePage.module.css";

// The sidebar's mini boards use the same colours as the 3D spheres.
const MARK_COLORS = { X: PLAYERS.X.color, O: PLAYERS.O.color };

// Week 01's page. This component owns the game state ("lifting state up"),
// so the 3D view and every sidebar card read from the same source and can't
// disagree.
export default function TicTacToePage({ game }) {
  // useReducer(reducer, arg, init): React calls init(arg) once for the
  // first state. Passing the function rather than calling it here avoids
  // building a fresh empty board on every render only to throw it away.
  const [session, dispatch] = useReducer(sessionReducer, undefined, initialSession);
  const info = describeBoard(session.board);

  // View settings for the toggle row. "flat" (2D view) isn't connected to
  // anything yet.
  const [view, setView] = useState({ rotate: false, spread: false, flat: false });
  const [soundOn, setSoundOn] = useState(true);

  const toggles = [
    { id: "rotate", label: "Rotate", pressed: view.rotate },
    { id: "spread", label: "Spread layers", pressed: view.spread },
    { id: "flat", label: "2D view", pressed: view.flat },
  ];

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
        <Stage
          label={`${SIZE}×${SIZE}×${SIZE} · drag to rotate`}
          toggles={toggles}
          onToggle={(id) => setView((v) => ({ ...v, [id]: !v[id] }))}
        >
          <Game
            board={session.board}
            turn={info.turn}
            winningLine={info.winningLine}
            gameOver={info.gameOver}
            onCellClick={(index) => dispatch({ type: "play", index })}
            autoRotate={view.rotate}
            spreadLayers={view.spread}
          />
        </Stage>
      }
      sidebar={
        <>
          <StatusCard {...statusText(info)} />
          <ScoreCard
            left={{ name: PLAYERS.X.name, mark: "X", score: session.score.X }}
            right={{ name: PLAYERS.O.name, mark: "O", score: session.score.O }}
          />
          <LayersCard
            board={session.board}
            size={SIZE}
            highlighted={info.winningLine}
            colors={MARK_COLORS}
          />
          <div className={styles.actions}>
            <PillButton onClick={() => dispatch({ type: "reset" })}>
              {info.gameOver ? "Play again" : "Restart"} <span aria-hidden="true">▶</span>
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

// Turns the board description into the status card's three lines.
function statusText({ winner, isDraw, turn, moveCount, gameOver }) {
  const label = `Move ${moveCount}${gameOver ? " · Game over" : ""}`;

  if (winner) {
    return { label, title: `${PLAYERS[winner].name} wins`, detail: "Four in a row." };
  }
  if (isDraw) {
    return { label, title: "Draw", detail: "The cube is full and nobody got four." };
  }
  return {
    label,
    title: `${PLAYERS[turn].name}'s turn`,
    detail: "Click an empty cell to place your mark.",
  };
}
