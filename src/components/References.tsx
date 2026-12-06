import { useEffect, useRef, useState } from "react";
import { paperReferences, type Reference } from "../references";

// The references the page highlights, by BibTeX key; numbers follow the article.
const KEY = [
  "groth2016size",
  "sun2021survey",
  "ramezan2024zkiot",
  "luong2022privacy",
  "yang2025sustainable",
  "uriarte2021distributed",
  "weerasinghe2023pom",
  "baldimtsi2024zklogin",
];

function Item({ r }: { r: Reference }) {
  return (
    <li value={r.n}>
      {r.text}{" "}
      {r.url && (
        <a href={r.url} target="_blank" rel="noopener noreferrer">
          {r.url.replace(/^https:\/\/doi\.org\//, "doi:")}
        </a>
      )}
    </li>
  );
}

/** Key references of the article, with the full numbered list in a dialog. */
export function References() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const key = KEY.map((k) => paperReferences.find((r) => r.key === k)).filter((r): r is Reference => Boolean(r));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <ol className="refs">
        {key.map((r) => (
          <Item key={r.key} r={r} />
        ))}
      </ol>
      <button type="button" className="btn refs-more" onClick={() => setOpen(true)}>
        View all {paperReferences.length} references
      </button>
      <dialog
        ref={dialog}
        className="refs-dialog"
        aria-label="All references of the article"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      >
        <div className="refs-dialog-head">
          <h2>References</h2>
          <button type="button" className="close" aria-label="Close" onClick={() => setOpen(false)}>
            ×
          </button>
        </div>
        <p className="refs-note">As numbered in the ADVANCE 2027 article.</p>
        <ol className="refs">
          {paperReferences.map((r) => (
            <Item key={r.key} r={r} />
          ))}
        </ol>
      </dialog>
    </>
  );
}
