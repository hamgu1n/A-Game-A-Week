import { ColorStripe } from "./ColorStripe";
import { SettingsMenu } from "./SettingsMenu";
import { SignCard } from "./SignCard";
import styles from "./SignHeader.module.css";

// Black header sign plus the colour stripe under it. Pages fill the two
// slots: `start` (left) and `end` (right). The Settings menu is always added
// at the far right so it's on every page.
export function SignHeader({ start, end }) {
  return (
    <div className={styles.wrap}>
      <SignCard as="header" className={styles.header}>
        <div className={styles.start}>{start}</div>
        <div className={styles.end}>
          {end}
          <SettingsMenu />
        </div>
      </SignCard>
      <ColorStripe />
    </div>
  );
}
