import { describe, expect, it } from "vitest";
import { SIZE, toIndex } from "./logic";
import { describeBoard, initialSession, sessionReducer } from "./session";

// Plays a list of cell indexes in order, X first.
function playAll(indexes, state = initialSession()) {
  return indexes.reduce(
    (s, index) => sessionReducer(s, { type: "play", index }),
    state,
  );
}

// X fills the pillar at (0,0); O plays along the pillar at (1,0) in between.
const xPillar = Array.from({ length: SIZE }, (_, z) => toIndex(0, 0, z));
const oMoves = Array.from({ length: SIZE - 1 }, (_, z) => toIndex(1, 0, z));
const xWinsMoves = xPillar.flatMap((x, i) =>
  i < oMoves.length ? [x, oMoves[i]] : [x],
);

describe("sessionReducer", () => {
  it("places the current player's mark", () => {
    const state = playAll([5]);
    expect(state.board[5]).toBe("X");
  });

  it("ignores an illegal move and returns the same state", () => {
    const state = playAll([5]);
    expect(sessionReducer(state, { type: "play", index: 5 })).toBe(state);
  });

  it("scores the winner once, on the winning move", () => {
    const state = playAll(xWinsMoves);
    expect(state.score).toEqual({ X: 1, O: 0 });
  });

  it("ignores moves after a win, so the score can't double-count", () => {
    const won = playAll(xWinsMoves);
    const after = sessionReducer(won, {
      type: "play",
      index: toIndex(3, 3, 3),
    });
    expect(after).toBe(won);
  });

  it("reset clears the board but keeps the score", () => {
    const won = playAll(xWinsMoves);
    const reset = sessionReducer(won, { type: "reset" });
    expect(reset.board.every((cell) => cell === null)).toBe(true);
    expect(reset.score).toEqual({ X: 1, O: 0 });
  });

  it("throws on an unknown action instead of silently doing nothing", () => {
    expect(() => sessionReducer(initialSession(), { type: "nope" })).toThrow();
  });
});

describe("describeBoard", () => {
  it("describes a fresh board", () => {
    const info = describeBoard(initialSession().board);
    expect(info).toMatchObject({
      turn: "X",
      winner: null,
      gameOver: false,
      moveCount: 0,
    });
  });

  it("reports the winner and the winning line", () => {
    const info = describeBoard(playAll(xWinsMoves).board);
    expect(info.winner).toBe("X");
    expect(info.gameOver).toBe(true);
    expect([...info.winningLine].sort()).toEqual([...xPillar].sort());
  });
});
