import styles from "./SignCard.module.css";

// Black sign panel with the thin white rule near the top. The building
// block for the header, footer, hero and cards.
//
// `as` renders it as any element or component (header, footer, section, a
// router Link...) with the same look. It's renamed to `Element` because JSX
// treats lowercase names as HTML tags and capitalised names as variables.
export function SignCard({ as: Element = "div", className = "", children, ...rest }) {
  return (
    <Element className={`${styles.sign} ${className}`} {...rest}>
      {children}
    </Element>
  );
}
