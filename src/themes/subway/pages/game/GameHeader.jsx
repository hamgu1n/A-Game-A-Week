import { Link } from "react-router";
import { SITE_NAME } from "../../../../config";
import { Bullet } from "../../components/Bullet";
import { SignHeader } from "../../components/SignHeader";
import { ToggleButton } from "../../components/ToggleButton";
import styles from "./GameHeader.module.css";

// Header sign for a game page: back link, the game's bullet and title on
// the left; Rules and the sound toggle on the right (Settings is added by
// SignHeader).
export function GameHeader({ game, soundOn, onToggleSound, onOpenRules }) {
  return (
    <SignHeader
      start={
        <>
          <Link to="/" className={styles.back}>
            <span aria-hidden="true">←</span>
            {/* Files in public/ are served from the site root, so the path
                is just /icon.svg. alt="" marks it as decorative: the text
                next to it already names the link. */}
            <img src="/icon.svg" alt="" className={styles.icon} />
            {/* Hidden on phones to save room, but only visually: screen
                readers still get the link's name. */}
            <span className={styles.backText}>{SITE_NAME}</span>
          </Link>
          <span className={styles.game}>
            <Bullet week={game.week} size={36} />
            <h1 className={styles.title}>{game.title}</h1>
          </span>
        </>
      }
      end={
        <>
          <button type="button" onClick={onOpenRules}>
            Rules
          </button>
          <ToggleButton pressed={soundOn} onClick={onToggleSound}>
            <span aria-hidden="true">♪</span> Sound
          </ToggleButton>
        </>
      }
    />
  );
}
