import { BottomDock } from "../../components/BottomDock";
import styles from "./GameLayout.module.css";

// Reusable game-page frame. It only arranges slots; each game decides what
// goes in them:
//   header   usually <GameHeader>
//   stage    usually <Stage> with the game inside
//   sidebar  the stacked cards and buttons on the right
export function GameLayout({ header, stage, sidebar }) {
  return (
    <div className={styles.page}>
      {header}
      <main className={styles.main}>
        {stage}
        <aside className={styles.sidebar} aria-label="Game info">
          {sidebar}
        </aside>
      </main>
      <BottomDock />
    </div>
  );
}
