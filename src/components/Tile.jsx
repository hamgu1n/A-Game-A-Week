import styles from "./Tile.module.css";

// The basic block of the poster look: a chunky rounded block filled with
// one palette role. `tone` picks the role: "panel" | "hero" | "accent" | "nav".
//
// `as` lets a Tile render as any element or component (section, nav, a router
// Link...) while keeping the same look. It's renamed to `Element` because JSX
// treats lowercase names as HTML tags and capitalised names as variables.
export function Tile({
  as: Element = "div",
  tone = "panel",
  className = "",
  children,
  ...rest
}) {
  return (
    <Element className={`${styles.tile} ${styles[tone]} ${className}`} {...rest}>
      {children}
    </Element>
  );
}
