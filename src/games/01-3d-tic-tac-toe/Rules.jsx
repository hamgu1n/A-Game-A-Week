import { LINES, SIZE } from "./logic";
import { PLAYERS } from "./player";
import styles from "./Rules.module.css";

// Rules for 3D Tic-Tac-Toe, shown in the Rules dialog. Numbers come from
// the game code (SIZE, LINES) so the text can't drift out of date.
export function Rules() {
  const cells = SIZE ** 3;

  return (
    <div className={styles.rules}>
      <section>
        <h3 className="mono-label">Goal</h3>
        <p>
          Get {SIZE} of your marks in a straight line anywhere in the {SIZE}×
          {SIZE}×{SIZE} cube.
        </p>
      </section>

      <section>
        <h3 className="mono-label">Turns</h3>
        <p>
          <strong>{PLAYERS.X.name}</strong> goes first, then{" "}
          <strong>{PLAYERS.O.name}</strong>. Take turns placing a mark in any
          empty cell.
        </p>
      </section>

      <section>
        <h3 className="mono-label">What counts as a line</h3>
        <ul>
          <li>Rows and columns across one layer</li>
          <li>Pillars straight down through all {SIZE} layers</li>
          <li>Diagonals across one layer</li>
          <li>Diagonals that slant from the top layer to the bottom one</li>
          <li>
            The 4 long diagonals from corner to opposite corner, through the
            centre
          </li>
        </ul>
        <p>That's {LINES.length} ways to win.</p>
      </section>

      <section>
        <h3 className="mono-label">Draw</h3>
        <p>If all {cells} cells fill up and nobody has a line, it's a draw.</p>
      </section>

      <section>
        <h3 className="mono-label">Controls</h3>
        <ul>
          <li>
            Click an empty cell to play. Drag to rotate the cube, scroll to
            zoom.
          </li>
          <li>
            <strong>Rotate</strong> spins the cube slowly.{" "}
            <strong>Spread layers</strong> pulls the layers apart so you can see
            into the middle.
          </li>
          <li>
            <strong>2D view</strong> lays all {SIZE} layers side by side. You
            can also play there with the keyboard: Tab to a cell, then Enter.
          </li>
        </ul>
      </section>

      <section>
        <h3 className="mono-label">Tip</h3>
        <p>
          The 8 corners and the 8 cells in the very middle are each on 7 lines.
          Every other cell is on only 4. Claim those 16 early.
        </p>
      </section>
    </div>
  );
}
