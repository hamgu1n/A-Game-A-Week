import styles from "./GameLayout.module.css";

// Reusable game-page frame. It only arranges slots; every game decides
// what goes in them:
//   topBar   usually <GameTopBar>
//   stage    usually <Stage> with the game inside
//   sidebar  the stacked cards and buttons on the right
export function GameLayout({ palette, topBar, stage, sidebar }) {
  return (
    <div className={styles.page} data-palette={palette}>
      {topBar}
      <main className={styles.main}>
        {stage}
        <aside className={styles.sidebar} aria-label="Game info">
          {sidebar}
        </aside>
      </main>
    </div>
  );
}
