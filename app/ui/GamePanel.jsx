"use client";

import { useId, useRef, useState } from "react";
import { X } from "lucide-react";
import styles from "./arena.module.css";

// Native modal dialogs keep keyboard focus inside and return it to the trigger.
export default function GamePanel({ title, label, trigger, className, drawer, children }) {
  const ref = useRef(null);
  const heading = useId();
  const [open, setOpen] = useState(false);
  const close = () => ref.current.close();
  return (
    <>
      <button type="button" className={className} aria-label={label} aria-haspopup="dialog"
        onClick={() => { setOpen(true); ref.current.showModal(); }}>
        {trigger}
      </button>
      <dialog ref={ref} aria-labelledby={heading} className={`${styles.panel} ${drawer ? styles.drawer : ""}`}
        onClose={() => setOpen(false)} onClick={(e) => { if (e.target === ref.current) close(); }}>
        <div className={styles.panelContent}>
          <div className={styles.panelHeading}>
            <h2 id={heading}>{title}</h2>
            <button type="button" onClick={close} aria-label="Close" className={styles.iconButton}><X size={19} /></button>
          </div>
          {open && (typeof children === "function" ? children(close) : children)}
        </div>
      </dialog>
    </>
  );
}
