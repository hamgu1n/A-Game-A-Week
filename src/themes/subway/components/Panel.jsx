import styles from "./Panel.module.css";

// Light panel: white with a thin grey border. `as` works like SignCard's.
export function Panel({ as: Element = "div", className = "", children, ...rest }) {
  return (
    <Element className={`${styles.panel} ${className}`} {...rest}>
      {children}
    </Element>
  );
}
