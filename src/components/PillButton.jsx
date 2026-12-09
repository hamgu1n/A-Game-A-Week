import { Link } from "react-router";
import styles from "./PillButton.module.css";

// Pill-shaped button. variant: "filled" (palette button colours) or "outline".
// With `to` it renders a router Link: something that goes somewhere should
// be a real link (middle-click, "open in new tab" work). Without `to` it's a
// <button> for actions.
export function PillButton({
  variant = "filled",
  to,
  className = "",
  children,
  ...rest
}) {
  const classes = `${styles.pill} ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  // type="button" stops it from submitting a form if it ever ends up in one.
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
