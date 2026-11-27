import type { CSSProperties } from "react";
import type { FigureItem } from "../content";
import { useLightbox } from "./Lightbox";

export function Figure({ item }: { item: FigureItem }) {
  const open = useLightbox();
  return (
    <figure className="fig">
      <button type="button" onClick={() => open(item)} aria-label={`Enlarge: ${item.alt}`}>
        <img loading="lazy" src={item.src} alt={item.alt} width={item.width} height={item.height} />
      </button>
      <figcaption>
        <b>{item.title}</b> {item.caption}
      </figcaption>
    </figure>
  );
}

/**
 * A row of figures whose column widths follow each image's aspect ratio,
 * so every image in the row renders at the same height (no empty space).
 */
export function FigureRow({ items }: { items: FigureItem[] }) {
  const style = { gridTemplateColumns: items.map((f) => `minmax(0, ${(f.width / f.height).toFixed(3)}fr)`).join(" ") } as CSSProperties;
  return (
    <div className="fig-row" style={style}>
      {items.map((f) => (
        <Figure key={f.src} item={f} />
      ))}
    </div>
  );
}
