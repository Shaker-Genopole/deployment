import { useState, type MouseEvent } from "react";
import type { HeroLogo } from "../content";

/**
 * Partner tiles under the hero photo. Hover lifts a tile. The first click makes it
 * pop to the front with its name; clicking the active tile (or its name) opens the
 * institution's website in a new tab.
 */
export function HeroLogos({ logos }: { logos: HeroLogo[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [burst, setBurst] = useState(0);

  const onClick = (i: number) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (active === i) return; // already popped: follow the link
    e.preventDefault();
    setActive(i);
    setBurst((b) => b + 1); // restarts the pop animation
  };

  return (
    <div className={active === null ? "logo-tiles" : "logo-tiles has-active"}>
      {logos.map((l, i) => {
        const on = active === i;
        return (
          <a
            key={on ? `${l.name}-${burst}` : l.name}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className={on ? "logo-tile active" : "logo-tile"}
            style={{ ["--ring" as string]: l.color }}
            aria-label={on ? `Open the ${l.name} website` : `${l.name}: show details`}
            onClick={onClick(i)}
          >
            <img src={l.logo} alt="" />
            <span className="logo-name">{l.name} ↗</span>
          </a>
        );
      })}
    </div>
  );
}
