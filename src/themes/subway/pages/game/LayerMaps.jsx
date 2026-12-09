import { Panel } from "../../components/Panel";
import styles from "./LayerMaps.module.css";

// Flat map of every layer of a size×size×size board. Purely presentational:
// it draws whatever board it's given.
//
// board:       flat array of "X" | "O" | null, length size³
// size:        cells per side (4 for the 4×4×4 game)
// highlighted: indexes to tint, e.g. the winning line
// colors:      { X, O } CSS colours for the dots, e.g. the 3D sphere colours
//
// Assumes the same index layout as toIndex() in the game's logic.js:
//   index = z * size * size + y * size + x
// so each layer z is one contiguous slice of the array.
export function LayerMaps({ board, size, highlighted = [], colors }) {
  const layerLength = size * size;
  const highlightSet = new Set(highlighted); // fast "is this index highlighted?" lookups

  // Top layer first, so the panel reads top-to-bottom like the stack on screen.
  const layerOrder = Array.from({ length: size }, (_, i) => size - 1 - i);

  return (
    <Panel
      as="section"
      className={styles.panel}
      aria-label="Layer maps"
      // The CSS only uses var(--x-color) / var(--o-color), so setting them
      // here recolours every dot in the panel.
      style={{ "--x-color": colors.X, "--o-color": colors.O }}
    >
      <h2 className={`mono-label ${styles.heading}`}>Layer maps</h2>
      <div className={styles.layers}>
        {layerOrder.map((z) => {
          const start = z * layerLength;
          const cells = board.slice(start, start + layerLength);

          return (
            <figure key={z} className={styles.layer}>
              {/* --size feeds repeat(var(--size), 1fr) in the CSS, so the
                  grid's column count follows the prop. */}
              <div className={styles.grid} style={{ "--size": size }} aria-hidden="true">
                {cells.map((mark, i) => {
                  const index = start + i;
                  const cellClass = highlightSet.has(index)
                    ? `${styles.cell} ${styles.highlight}`
                    : styles.cell;
                  const dotClass = mark === "X" ? styles.x : mark === "O" ? styles.o : null;

                  return (
                    <span key={index} className={cellClass}>
                      {dotClass && <span className={`${styles.dot} ${dotClass}`} />}
                    </span>
                  );
                })}
              </div>
              <figcaption className={`mono-label ${styles.caption}`}>
                {layerName(z, size)}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </Panel>
  );
}

function layerName(z, size) {
  if (z === size - 1) return `L${z + 1} · top`;
  if (z === 0) return `L${z + 1} · bottom`;
  return `L${z + 1}`;
}
