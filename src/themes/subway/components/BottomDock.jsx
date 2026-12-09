import { GAMES } from "../../../data/games";
import { tickerMessages } from "../../../data/schedule";
import { Footer } from "./Footer";
import { Ticker } from "./Ticker";
import styles from "./BottomDock.module.css";

// The GitHub footer, plus the ticker when `ticker` is true (the homepage),
// pinned to the bottom of the screen. Put it as the last child of a page.
export function BottomDock({ ticker = false }) {
  return (
    <div className={styles.dock}>
      {ticker && <Ticker messages={tickerMessages(GAMES, new Date())} />}
      <Footer />
    </div>
  );
}
