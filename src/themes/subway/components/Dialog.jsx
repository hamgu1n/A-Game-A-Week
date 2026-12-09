import { useEffect, useId, useRef } from "react";
import styles from "./Dialog.module.css";

// Modal dialog built on the browser's <dialog> element.
//
// open:     whether it's showing
// onClose:  called when it closes (✕ button, Esc, or a click outside)
// title:    heading at the top
// children: the body
//
// showModal() gives a lot for free: everything behind it stops responding,
// keyboard focus moves into the dialog and stays there, and Esc closes it.
export function Dialog({ open, onClose, title, children }) {
  const ref = useRef(null);
  const titleId = useId();

  // <dialog> is opened and closed by calling methods on it, not with a
  // prop, so an effect keeps it in sync with `open`.
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // The inner wrapper fills the whole dialog box, so a click whose target
  // is the <dialog> itself can only have landed on the backdrop outside it.
  function handleClick(event) {
    if (event.target === ref.current) ref.current.close();
  }

  return (
    // onClose fires however it closed (Esc, ✕, backdrop), so the parent's
    // `open` state always ends up false.
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleClick}
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <button type="button" className={styles.close} onClick={() => ref.current.close()}>
            <span aria-hidden="true">✕</span>
            <span className="visually-hidden">Close</span>
          </button>
        </header>
        <div className={styles.body}>{children}</div>
      </div>
    </dialog>
  );
}
