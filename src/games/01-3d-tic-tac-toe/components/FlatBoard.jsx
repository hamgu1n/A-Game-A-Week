import { SIZE, toIndex } from "../logic";
import { PLAYERS } from "../player";
import styles from "./FlatBoard.module.css";

// 2D view: every layer as a flat grid, side by side, bottom layer first.
// Takes the same props as the 3D Game, so the page can swap one for the
// other and the game state carries over.
//
// Each cell is a real <button>, so this view can be played with a keyboard
// (Tab to a cell, Enter to place) and works with screen readers.
export function FlatBoard({ board, turn, winningLine, gameOver, onCellClick }) {
  const winning = new Set(winningLine);
  const layers = Array.from({ length: SIZE }, (_, z) => z); // L1 (bottom) → L4 (top)
  const rows = Array.from({ length: SIZE }, (_, y) => y);

  return (
    <div
      className={styles.board}
      // Colours as custom properties: the CSS uses them for the marks and
      // for the hover preview in the current player's colour.
      style={{
        "--x-color": PLAYERS.X.color,
        "--o-color": PLAYERS.O.color,
        "--turn-color": PLAYERS[turn].color,
      }}
    >
      <div className={styles.layers}>
        {layers.map((z) => (
          <section key={z} className={styles.layer} aria-label={layerName(z)}>
            <p className={`mono-label ${styles.caption}`}>{layerName(z)}</p>
            <div className={styles.grid} style={{ "--size": SIZE }}>
              {rows.map((y) =>
                rows.map((x) => {
                  const index = toIndex(x, y, z);
                  const mark = board[index];
                  const playable = !mark && !gameOver;

                  return (
                    <button
                      key={index}
                      type="button"
                      className={cellClass(mark, winning.has(index))}
                      // aria-disabled instead of disabled: disabled buttons
                      // can't be focused, so keyboard and screen-reader users
                      // couldn't move over filled cells to read them.
                      aria-disabled={!playable}
                      aria-label={`${layerName(z)}, row ${y + 1}, column ${x + 1}: ${
                        mark ? PLAYERS[mark].name : "empty"
                      }`}
                      onClick={() => playable && onCellClick(index)}
                    >
                      {mark && <span className={styles.disc} />}
                    </button>
                  );
                }),
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function layerName(z) {
  if (z === 0) return "L1 · bottom";
  if (z === SIZE - 1) return `L${SIZE} · top`;
  return `L${z + 1}`;
}

function cellClass(mark, isWinning) {
  return [
    styles.cell,
    mark === "X" && styles.x,
    mark === "O" && styles.o,
    isWinning && styles.winning,
  ]
    .filter(Boolean)
    .join(" ");
}
