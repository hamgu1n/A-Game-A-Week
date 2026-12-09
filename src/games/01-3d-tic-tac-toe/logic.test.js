import { describe, it, expect } from "vitest";
import {
  SIZE,
  LINES,
  emptyBoard,
  toIndex,
  toCoords,
  currentPlayer,
  lineFrom,
  lineWinner,
  checkWin,
  findWin,
  isLegalMove,
  play,
} from "./logic";

// Build a board with marks at specific indices, e.g. boardWith({ 0: "X", 5: "O" })
function boardWith(marks) {
  const board = emptyBoard();
  for (const [index, mark] of Object.entries(marks))
    board[Number(index)] = mark;
  return board;
}

// Play a sequence of moves from an empty board
function playAll(moves) {
  return moves.reduce((board, index) => play(board, index), emptyBoard());
}

describe("emptyBoard", () => {
  it("has 64 cells", () => {
    expect(emptyBoard()).toHaveLength(SIZE ** 3);
  });

  it("starts with every cell empty", () => {
    expect(emptyBoard().every((cell) => cell === null)).toBe(true);
  });

  it("returns a new array each time", () => {
    expect(emptyBoard()).not.toBe(emptyBoard());
  });
});

describe("toIndex", () => {
  it("puts the first corner at 0", () => {
    expect(toIndex(0, 0, 0)).toBe(0);
  });

  it("puts the last corner at 63", () => {
    expect(toIndex(3, 3, 3)).toBe(63);
  });

  it("steps by 1 in x, 4 in y, and 16 in z", () => {
    expect(toIndex(1, 0, 0)).toBe(1);
    expect(toIndex(0, 1, 0)).toBe(4);
    expect(toIndex(0, 0, 1)).toBe(16);
  });
});

describe("toCoords", () => {
  it("handles a cell where x and y differ", () => {
    expect(toCoords(6)).toEqual([2, 1, 0]);
  });

  it("handles a cell in a higher layer", () => {
    expect(toCoords(26)).toEqual([2, 2, 1]);
  });

  it("round-trips with toIndex for every cell", () => {
    for (let i = 0; i < SIZE ** 3; i++) {
      expect(toIndex(...toCoords(i))).toBe(i);
    }
  });
});

describe("currentPlayer", () => {
  it("starts with X", () => {
    expect(currentPlayer(emptyBoard())).toBe("X");
  });

  it("is O after one mark", () => {
    expect(currentPlayer(boardWith({ 0: "X" }))).toBe("O");
  });

  it("is X again after two marks", () => {
    expect(currentPlayer(boardWith({ 0: "X", 1: "O" }))).toBe("X");
  });
});

describe("lineFrom", () => {
  it("builds the main space diagonal", () => {
    expect(lineFrom(0, 0, 0, 1, 1, 1)).toEqual([0, 21, 42, 63]);
  });

  it("builds an anti-diagonal with a negative step", () => {
    expect(lineFrom(0, 3, 0, 1, -1, 0)).toEqual([12, 9, 6, 3]);
  });

  it("builds a pillar through all four layers", () => {
    expect(lineFrom(0, 0, 0, 0, 0, 1)).toEqual([0, 16, 32, 48]);
  });

  it("throws when the line runs off the high end", () => {
    expect(() => lineFrom(1, 0, 0, 1, 0, 0)).toThrow();
  });

  it("throws when the line runs off the low end", () => {
    expect(() => lineFrom(0, 0, 0, 0, -1, 0)).toThrow();
  });

  it("throws when the start is off the board", () => {
    expect(() => lineFrom(-1, 0, 0, 0, 1, 0)).toThrow();
  });
});

describe("LINES", () => {
  const countLinesThrough = (index) =>
    LINES.filter((line) => line.includes(index)).length;

  it("has exactly 76 winning lines", () => {
    expect(LINES).toHaveLength(76);
  });

  it("has no duplicate lines, in either direction", () => {
    const keys = LINES.map((line) => [...line].sort((a, b) => a - b).join(","));
    expect(new Set(keys).size).toBe(76);
  });

  it("gives every line four different cells on the board", () => {
    for (const line of LINES) {
      expect(line).toHaveLength(SIZE);
      expect(new Set(line).size).toBe(SIZE);
      for (const index of line) {
        expect(index).toBeGreaterThanOrEqual(0);
        expect(index).toBeLessThan(SIZE ** 3);
      }
    }
  });

  it("runs 7 lines through each corner", () => {
    expect(countLinesThrough(toIndex(0, 0, 0))).toBe(7);
    expect(countLinesThrough(toIndex(3, 3, 3))).toBe(7);
  });

  it("runs 7 lines through each center cell", () => {
    expect(countLinesThrough(toIndex(1, 1, 1))).toBe(7);
    expect(countLinesThrough(toIndex(2, 2, 1))).toBe(7);
  });

  it("runs 4 lines through an edge or face cell", () => {
    expect(countLinesThrough(toIndex(1, 0, 0))).toBe(4);
    expect(countLinesThrough(toIndex(1, 1, 0))).toBe(4);
  });
});

describe("lineWinner", () => {
  const line = [0, 1, 2, 3];

  it("returns null for an empty line", () => {
    expect(lineWinner(emptyBoard(), line)).toBeNull();
  });

  it("returns X when X fills the line", () => {
    expect(
      lineWinner(boardWith({ 0: "X", 1: "X", 2: "X", 3: "X" }), line),
    ).toBe("X");
  });

  it("returns O when O fills the line", () => {
    expect(
      lineWinner(boardWith({ 0: "O", 1: "O", 2: "O", 3: "O" }), line),
    ).toBe("O");
  });

  it("returns null when one cell is empty", () => {
    expect(lineWinner(boardWith({ 0: "X", 1: "X", 2: "X" }), line)).toBeNull();
  });

  it("returns null when the marks are mixed", () => {
    expect(
      lineWinner(boardWith({ 0: "X", 1: "X", 2: "O", 3: "X" }), line),
    ).toBeNull();
  });
});

describe("checkWin", () => {
  it("finds no winner on an empty board", () => {
    expect(checkWin(emptyBoard())).toBeNull();
  });

  it("finds a win on every one of the 76 lines", () => {
    for (const line of LINES) {
      const board = boardWith(Object.fromEntries(line.map((i) => [i, "X"])));
      expect(checkWin(board)).toBe("X");
    }
  });

  it("reports O when O wins", () => {
    expect(checkWin(boardWith({ 0: "O", 21: "O", 42: "O", 63: "O" }))).toBe(
      "O",
    );
  });

  it("does not count lines that wrap around an edge", () => {
    // cells 2, 3, 4, 5 look consecutive but cross from row 0 into row 1
    expect(checkWin(boardWith({ 2: "X", 3: "X", 4: "X", 5: "X" }))).toBeNull();
  });

  it("does not count three in a row", () => {
    expect(checkWin(boardWith({ 0: "X", 1: "X", 2: "X" }))).toBeNull();
  });
});

describe("findWin", () => {
  it("returns null on an empty board", () => {
    expect(findWin(emptyBoard())).toBeNull();
  });

  it("returns the winner and the winning line", () => {
    const board = boardWith({ 0: "O", 21: "O", 42: "O", 63: "O" });
    expect(findWin(board)).toEqual({ player: "O", line: [0, 21, 42, 63] });
  });

  it("returns a line that is one of LINES", () => {
    const board = boardWith({ 0: "X", 16: "X", 32: "X", 48: "X" });
    const { line } = findWin(board);
    expect(LINES).toContainEqual(line);
  });

  it("agrees with checkWin on every single-line win", () => {
    for (const line of LINES) {
      const board = boardWith(Object.fromEntries(line.map((i) => [i, "O"])));
      expect(findWin(board).player).toBe(checkWin(board));
      expect(findWin(board).line).toEqual(line);
    }
  });

  it("returns null when there is no win", () => {
    expect(findWin(boardWith({ 0: "X", 1: "X", 2: "X" }))).toBeNull();
  });
});

describe("isLegalMove", () => {
  it("allows any empty cell on a fresh board", () => {
    expect(isLegalMove(emptyBoard(), 0)).toBe(true);
    expect(isLegalMove(emptyBoard(), 63)).toBe(true);
  });

  it("rejects a taken cell", () => {
    expect(isLegalMove(boardWith({ 5: "X" }), 5)).toBe(false);
  });

  it("rejects indices off the board", () => {
    expect(isLegalMove(emptyBoard(), -1)).toBe(false);
    expect(isLegalMove(emptyBoard(), 64)).toBe(false);
  });

  it("rejects non-integer indices", () => {
    expect(isLegalMove(emptyBoard(), 1.5)).toBe(false);
  });

  it("rejects every move once someone has won", () => {
    const won = boardWith({ 0: "X", 1: "X", 2: "X", 3: "X" });
    expect(isLegalMove(won, 10)).toBe(false);
  });
});

describe("play", () => {
  it("places X first", () => {
    expect(play(emptyBoard(), 5)[5]).toBe("X");
  });

  it("does not change the board it was given", () => {
    const board = emptyBoard();
    play(board, 5);
    expect(board.every((cell) => cell === null)).toBe(true);
  });

  it("returns a new array", () => {
    const board = emptyBoard();
    expect(play(board, 5)).not.toBe(board);
  });

  it("alternates X and O", () => {
    const board = playAll([0, 1, 2]);
    expect([board[0], board[1], board[2]]).toEqual(["X", "O", "X"]);
  });

  it("throws on a taken cell", () => {
    const board = play(emptyBoard(), 5);
    expect(() => play(board, 5)).toThrow();
  });

  it("throws on an index off the board", () => {
    expect(() => play(emptyBoard(), -1)).toThrow();
    expect(() => play(emptyBoard(), 64)).toThrow();
  });

  it("throws after someone has won", () => {
    const won = boardWith({
      0: "X",
      1: "X",
      2: "X",
      3: "X",
      16: "O",
      17: "O",
      18: "O",
    });
    expect(() => play(won, 30)).toThrow();
  });
});

describe("a full game", () => {
  it("lets X win down a pillar", () => {
    // X plays the pillar 0, 16, 32, 48; O plays elsewhere in between
    const board = playAll([0, 1, 16, 2, 32, 3, 48]);
    expect(checkWin(board)).toBe("X");
  });

  it("lets O win along a space diagonal", () => {
    // X plays scattered cells; O plays 0, 21, 42, 63
    const board = playAll([1, 0, 2, 21, 4, 42, 8, 63]);
    expect(checkWin(board)).toBe("O");
  });
});
