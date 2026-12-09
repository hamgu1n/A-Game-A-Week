import { GAMES } from "../../../data/games";
import { tickerMessages } from "../../../data/schedule";
import { Footer } from "./Footer";
import { Ticker } from "./Ticker";
import styles from "./BottomDock.module.css";

// The ticker plus the GitHub footer, pinned to the bottom of the screen.
// Put it as the last child of a page.
export function BottomDock() {
  return (
    <div className={styles.dock}>
      <Ticker messages={tickerMessages(GAMES, new Date())} />
      <Footer />
    </div>
  );
}
