import { Link } from "react-router";
import styles from "./Button.module.css";

// Rectangular button with a small radius.
// variant: "filled" (red), "outline", or "white" (for use on black signs).
// With `to` it renders a router Link: something that goes somewhere should
// be a real link (middle-click and "open in new tab" work). Without `to`
// it's a <button> for actions.
export function Button({ variant = "filled", to, className = "", children, ...rest }) {
  const classes = `${styles.button} ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
