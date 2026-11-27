import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { FigureItem } from "../content";

const LightboxContext = createContext<(fig: FigureItem) => void>(() => {});

export const useLightbox = () => useContext(LightboxContext);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<FigureItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <LightboxContext.Provider value={setOpen}>
      {children}
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.alt} onClick={(e) => e.target === e.currentTarget && close()}>
          <button ref={closeRef} className="close" type="button" aria-label="Close" onClick={close}>
            ×
          </button>
          <div>
            <img src={open.src} alt={open.alt} />
            <p>
              <b>{open.title}</b> {open.caption}
            </p>
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
