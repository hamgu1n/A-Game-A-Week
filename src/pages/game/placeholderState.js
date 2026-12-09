// FAKE game state so the layout can be seen before the real game is wired
// up. Replace each value with real state from the game, then delete this file.
import { SIZE, emptyBoard, toIndex } from "../../games/01-3d-tic-tac-toe/logic";

// X has won with a vertical "pillar" through x=1, y=1 (all four layers).
const winningLine = Array.from({ length: SIZE }, (_, z) => toIndex(1, 1, z));

function buildBoard() {
  const board = emptyBoard();
  for (const index of winningLine) board[index] = "X";
  board[toIndex(0, 0, 0)] = "O";
  board[toIndex(2, 3, 1)] = "O";
  board[toIndex(3, 2, 3)] = "O";
  return board; // 4 X + 3 O = move 7
}

export const PLACEHOLDER = {
  stageLabel: `${SIZE}×${SIZE}×${SIZE} · drag to rotate`,
  toggles: [
    { id: "rotate", label: "Rotate", pressed: true },
    { id: "spread", label: "Spread layers", pressed: false },
    { id: "flat", label: "2D view", pressed: false },
  ],
  status: {
    label: "Move 7 · Game over",
    title: "X wins",
    detail: "Four in a row straight down the pillar.",
  },
  score: {
    left: { name: "You", mark: "X", score: 3 },
    right: { name: "CPU", mark: "O", score: 1 },
  },
  board: buildBoard(),
  winningLine,
};
