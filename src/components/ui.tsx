import type { ReactNode } from "react";
import type { Card } from "../content";

export function Section({ title, lede, children }: { title: string; lede?: string; children: ReactNode }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </section>
  );
}

export function Tile({ card, children }: { card: Card; children?: ReactNode }) {
  return (
    <div className={`tile ${card.accent}`}>
      {card.icon && <div className="ico">{card.icon}</div>}
      <h3>{card.title}</h3>
      <p>{card.text}</p>
      {children}
    </div>
  );
}
