import { Panel } from "../../components/Panel";
import styles from "./Specimen.module.css";

// One entry in the component guide: what the component is, the idea behind
// it, its props, and a live example.
//
// id:       anchor for the table of contents (#id)
// name:     component name
// file:     where it lives, relative to src/themes/subway
// summary:  one or two sentences on what it's for
// concept:  { label, href } the underlying idea, linked to a primary source
// props:    [[name, description], ...]
// notes:    why it's built this way (JSX allowed)
// children: the live demo
export function Specimen({ id, name, file, summary, concept, props = [], notes, children }) {
  return (
    <Panel as="article" id={id} className={styles.specimen} aria-labelledby={`${id}-name`}>
      <header className={styles.header}>
        <h3 id={`${id}-name`} className={styles.name}>
          {`<${name}>`}
        </h3>
        <code className={styles.file}>{file}</code>
      </header>

      <p>{summary}</p>

      {concept && (
        <p className={styles.concept}>
          <span className="mono-label">Concept</span>{" "}
          <a href={concept.href} target="_blank" rel="noreferrer">
            {concept.label}
          </a>
        </p>
      )}

      {/* The demo sits on the page background, so it looks the way it does
          on a real page. */}
      <div className={styles.demo}>{children}</div>

      {props.length > 0 && (
        <dl className={styles.props}>
          {props.map(([prop, description]) => (
            <div key={prop} className={styles.prop}>
              <dt>
                <code>{prop}</code>
              </dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      )}

      {notes && <div className={styles.notes}>{notes}</div>}
    </Panel>
  );
}
