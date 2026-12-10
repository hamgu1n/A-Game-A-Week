import { GAMES } from "../../../data/games";
import { tickerMessages } from "../../../data/schedule";
import { Footer } from "./Footer";
import { setTickerOn } from "../preferences";
import { useShowTicker } from "../useShowTicker";
import { Ticker } from "./Ticker";
import styles from "./BottomDock.module.css";

// The GitHub footer, plus the ticker when `ticker` is true (the homepage)
// and the visitor hasn't switched it off, pinned to the bottom of the
// screen. Put it as the last child of a page.
//
// The ✕ switches it off for good (it's remembered); Settings turns it back on.
export function BottomDock({ ticker = false }) {
  const showTicker = useShowTicker();

  return (
    <div className={styles.dock}>
      {ticker && showTicker && (
        <Ticker messages={tickerMessages(GAMES, new Date())} onClose={() => setTickerOn(false)} />
      )}
      <Footer />
    </div>
  );
}
