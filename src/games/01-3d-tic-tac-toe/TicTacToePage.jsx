import { useReducer, useState } from "react";
import { SITE_NAME } from "../../config";
import { twoDigits } from "../../lib/format";
import { Button } from "../../themes/subway/components/Button";
import { CountdownClock } from "../../themes/subway/components/CountdownClock";
import { Dialog } from "../../themes/subway/components/Dialog";
import { Notice } from "../../themes/subway/components/Notice";
import { GameHeader } from "../../themes/subway/pages/game/GameHeader";
import { GameLayout } from "../../themes/subway/pages/game/GameLayout";
import { LayerMaps } from "../../themes/subway/pages/game/LayerMaps";
import { Stage } from "../../themes/subway/pages/game/Stage";
import { StatusCard } from "../../themes/subway/pages/game/StatusCard";
import { FlatBoard } from "./components/FlatBoard";
import Game from "./Game";
import { LINES, SIZE } from "./logic";
import { PLAYERS } from "./player";
import { Rules } from "./Rules";
import { describeBoard, initialSession, sessionReducer } from "./session";
import styles from "./TicTacToePage.module.css";

// The layer maps use the same colours as the 3D spheres.
const MARK_COLORS = { X: PLAYERS.X.color, O: PLAYERS.O.color };

// Week 01's page. This component owns the game state ("lifting state up"),
// so the 3D view and every sidebar card read from the same source and can't
// disagree.
export default function TicTacToePage({ game }) {
  // useReducer(reducer, arg, init): React calls init(arg) once for the
  // first state, instead of building a new empty board on every render.
  const [session, dispatch] = useReducer(
    sessionReducer,
    undefined,
    initialSession,
  );
  const info = describeBoard(session.board);

  // View settings for the toggle row.
  const [view, setView] = useState({
    rotate: false,
    spread: false,
    flat: false,
  });
  const [soundOn, setSoundOn] = useState(true);
  const [rulesOpen, setRulesOpen] = useState(false);

  // Rotate and Spread only affect the 3D cube, so they're disabled in 2D.
  const toggles = [
    {
      id: "rotate",
      label: "Rotate",
      pressed: view.rotate,
      disabled: view.flat,
    },
    {
      id: "spread",
      label: "Spread layers",
      pressed: view.spread,
      disabled: view.flat,
    },
    { id: "flat", label: "2D view", pressed: view.flat },
  ];

  // The 3D and 2D boards take the same props, so switching views keeps the
  // game exactly where it was: both just draw the one shared board state.
  const boardProps = {
    board: session.board,
    turn: info.turn,
    winningLine: info.winningLine,
    gameOver: info.gameOver,
    onCellClick: (index) => dispatch({ type: "play", index }),
  };

  // Highlight the winner's score, or whoever's turn it is.
  const leader = info.winner ?? (info.gameOver ? null : info.turn);
  const scoreRows = ["X", "O"].map((mark) => ({
    id: mark,
    label: `${PLAYERS[mark].name} · ${mark}`,
    value: twoDigits(session.score[mark]),
    highlight: mark === leader,
  }));

  return (
    <GameLayout
      header={
        <>
          <title>{`Week ${twoDigits(game.week)} · ${game.title} · ${SITE_NAME}`}</title>
          <GameHeader
            game={game}
            soundOn={soundOn}
            onToggleSound={() => setSoundOn((on) => !on)}
            onOpenRules={() => setRulesOpen(true)}
          />
          <Dialog
            open={rulesOpen}
            onClose={() => setRulesOpen(false)}
            title="How to play"
          >
            <Rules />
          </Dialog>
        </>
      }
      stage={
        <Stage
          label={
            view.flat
              ? `${SIZE} layers · side by side`
              : `${SIZE} × ${SIZE} × ${SIZE} cube · drag to rotate`
          }
          hint={`${LINES.length} ways to win`}
          toggles={toggles}
          onToggle={(id) => setView((v) => ({ ...v, [id]: !v[id] }))}
        >
          {view.flat ? (
            <FlatBoard {...boardProps} />
          ) : (
            <Game
              {...boardProps}
              autoRotate={view.rotate}
              spreadLayers={view.spread}
            />
          )}
        </Stage>
      }
      sidebar={
        <>
          <StatusCard {...statusText(info)} />
          <CountdownClock title="Score" rows={scoreRows} />
          <LayerMaps
            board={session.board}
            size={SIZE}
            highlighted={info.winningLine}
            colors={MARK_COLORS}
          />
          <Notice label="Tip">
            Stuck? Switch to 2D view to see all four layers side by side.
          </Notice>
          <div className={styles.actions}>
            <Button onClick={() => dispatch({ type: "reset" })}>
              {info.gameOver ? "Play again" : "Restart"}{" "}
              <span aria-hidden="true">→</span>
            </Button>
            <Button variant="outline" to="/">
              All games
            </Button>
          </div>
        </>
      }
    />
  );
}

// Turns the board description into the status card's content.
function statusText({ winner, isDraw, turn, moveCount, gameOver }) {
  const label = `Move ${moveCount}${gameOver ? " · Game over" : ""}`;

  if (winner) {
    return {
      label,
      title: `${PLAYERS[winner].name} wins`,
      detail: "Four in a row.",
      sphereColor: PLAYERS[winner].color,
    };
  }
  if (isDraw) {
    return {
      label,
      title: "Draw",
      detail: "The cube is full and nobody got four.",
    };
  }
  return {
    label,
    title: `${PLAYERS[turn].name}'s turn`,
    detail: "Click an empty cell to place your mark.",
    sphereColor: PLAYERS[turn].color,
  };
}
