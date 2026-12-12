// A play session: the current board plus the running score across games.
// The page passes sessionReducer to React's useReducer. It's a plain function
// with no React in it, so it can be tested directly (see session.test.js).
import {
  SIZE,
  currentPlayer,
  emptyBoard,
  findWin,
  isLegalMove,
  play,
} from "./logic";

export function initialSession() {
  return { board: emptyBoard(), score: { X: 0, O: 0 } };
}

// Takes the current state and an action, returns the next state. It never
// changes `state` itself; it returns a new object when something changes.
export function sessionReducer(state, action) {
  switch (action.type) {
    case "play": {
      // isLegalMove also rejects moves after someone has won.
      if (!isLegalMove(state.board, action.index)) return state;

      const board = play(state.board, action.index);
      const win = findWin(board);

      // Score once, on the move that wins. Further clicks are illegal moves,
      // so a win can't be counted twice.
      const score = win
        ? { ...state.score, [win.player]: state.score[win.player] + 1 }
        : state.score;

      return { board, score };
    }

    case "reset":
      return { ...state, board: emptyBoard() }; // new board, score kept

    default:
      throw new Error(`Unknown session action: ${action.type}`);
  }
}

// Everything the UI shows that can be worked out from the board alone.
// Computed on each render rather than stored, so it can't go stale.
export function describeBoard(board) {
  const win = findWin(board);
  const winner = win?.player ?? null;
  const moveCount = board.filter((cell) => cell !== null).length;
  const isDraw = !winner && moveCount === SIZE ** 3;

  return {
    turn: currentPlayer(board),
    winner,
    winningLine: win?.line ?? [],
    isDraw,
    gameOver: Boolean(winner) || isDraw,
    moveCount,
  };
}
