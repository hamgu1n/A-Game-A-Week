import { Tile } from "../../components/Tile";
import styles from "./LayersCard.module.css";

const GLYPHS = { X: "×", O: "○" };

// Flat view of every layer of a size×size×size board. Purely presentational:
// it draws whatever board it's given.
//
// board:       flat array of "X" | "O" | null, length size³
// size:        cells per side (4 for the 4×4×4 game)
// highlighted: indexes to tint, e.g. the winning line
// colors:      optional { X, O } CSS colours. Leave it out to use the
//              palette (hero / accent); pass the sphere colours to match
//              the 3D board.
//
// Assumes the same index layout as toIndex() in logic.js:
//   index = z * size * size + y * size + x
// so each layer z is one contiguous slice of the array.
export function LayersCard({ board, size, highlighted = [], colors }) {
  const layerLength = size * size;
  const highlightSet = new Set(highlighted); // fast "is this index highlighted?" lookups

  // Top layer first, so the card reads top-to-bottom like the stack on screen.
  const layerOrder = Array.from({ length: size }, (_, i) => size - 1 - i);

  // Overriding the two custom properties on this card recolours every
  // mark inside it; the CSS only ever uses var(--x-color) / var(--o-color).
  const colorStyle = colors ? { "--x-color": colors.X, "--o-color": colors.O } : undefined;

  return (
    <Tile tone="panel" className={styles.card} style={colorStyle}>
      <h2 className={`mono-label ${styles.heading}`}>Layers</h2>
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
                  const classes = [
                    styles.cell,
                    mark === "X" && styles.x,
                    mark === "O" && styles.o,
                    highlightSet.has(index) && styles.highlight,
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return (
                    <span key={index} className={classes}>
                      {GLYPHS[mark] ?? ""}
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
    </Tile>
  );
}

function layerName(z, size) {
  if (z === size - 1) return `L${z + 1} top`;
  if (z === 0) return `L${z + 1} bottom`;
  return `L${z + 1}`;
}
