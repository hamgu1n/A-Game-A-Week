export const SIZE = 4;

export const LINES = buildLines();

function buildLines() {
  const last = SIZE - 1;
  const lines = [];

  for (let i = 0; i < SIZE; i++) {
    for (let j = 0; j < SIZE; j++) {
      lines.push(lineFrom(0, i, j, 1, 0, 0)); // X - Row
      lines.push(lineFrom(i, 0, j, 0, 1, 0)); // Y - Column
      lines.push(lineFrom(i, j, 0, 0, 0, 1)); // Z - Pillar
    }

    lines.push(lineFrom(0, 0, i, 1, 1, 0)); // xy diagonal, layer i
    lines.push(lineFrom(0, last, i, 1, -1, 0)); // xy anti-diagonal
    lines.push(lineFrom(0, i, 0, 1, 0, 1)); // xz diagonal
    lines.push(lineFrom(0, i, last, 1, 0, -1)); // xz anti-diagonal
    lines.push(lineFrom(i, 0, 0, 0, 1, 1)); // yz diagonal
    lines.push(lineFrom(i, 0, last, 0, 1, -1)); // yz anti-diagonal
  }

  lines.push(lineFrom(0, 0, 0, 1, 1, 1)); // space diagonals
  lines.push(lineFrom(0, 0, last, 1, 1, -1));
  lines.push(lineFrom(0, last, 0, 1, -1, 1));
  lines.push(lineFrom(last, 0, 0, -1, 1, 1));

  return lines;
}

export function emptyBoard() {
  return Array(SIZE ** 3).fill(null);
}

export function toIndex(x, y, z) {
  return z * SIZE * SIZE + y * SIZE + x;
}

export function toCoords(index) {
  const x = index % SIZE;
  const y = Math.floor(index / SIZE) % SIZE;
  const z = Math.floor(index / (SIZE * SIZE));

  return [x, y, z];
}

export function currentPlayer(board) {
  const marks = board.filter((cell) => cell !== null).length;
  return marks % 2 === 0 ? "X" : "O";
}

export function lineFrom(x, y, z, dx, dy, dz) {
  const last = SIZE - 1;
  const onBoard = (v) => v >= 0 && v <= last;

  const start = [x, y, z];
  const end = [x + dx * last, y + dy * last, z + dz * last];

  if (!start.every(onBoard) || !end.every(onBoard)) {
    throw new Error(
      `Line from (${start}) with step (${dx}, ${dy}, ${dz}) goes off the board`,
    );
  }

  const line = [];

  for (let i = 0; i < SIZE; i++) {
    line.push(toIndex(x + dx * i, y + dy * i, z + dz * i));
  }

  return line;
}

export function lineWinner(board, line) {
  const first = board[line[0]];

  if (first && line.every((index) => board[index] === first)) {
    return first;
  }

  return null;
}

export function findWin(board) {
  for (const line of LINES) {
    const player = lineWinner(board, line);
    if (player) return { player, line };
  }
  return null;
}

export function checkWin(board) {
  return findWin(board)?.player ?? null;
}

export function isLegalMove(board, index) {
  if (index > board.length - 1 || index < 0 || !Number.isInteger(index)) {
    return false;
  }

  if (board[index]) {
    return false;
  }

  if (checkWin(board)) {
    return false;
  }

  return true;
}

export function play(board, index) {
  if (!isLegalMove(board, index)) {
    throw new Error("Illegal move.");
  }

  const newBoard = [...board];
  newBoard[index] = currentPlayer(board);
  return newBoard;
}
