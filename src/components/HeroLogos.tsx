import { useState } from "react";
import type { HeroLogo } from "../content";

/**
 * Partner tiles under the hero photo. Hover lifts a tile; a click makes it pop,
 * straighten and move to the front with its name, while the others fan out.
 */
export function HeroLogos({ logos }: { logos: HeroLogo[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [burst, setBurst] = useState(0);

  const pick = (i: number) => {
    setActive((cur) => (cur === i ? null : i));
    setBurst((b) => b + 1); // restarts the pop animation on every click
  };

  return (
    <div className={active === null ? "logo-tiles" : "logo-tiles has-active"}>
      {logos.map((l, i) => {
        const on = active === i;
        return (
          <button
            key={on ? `${l.name}-${burst}` : l.name}
            type="button"
            className={on ? "logo-tile active" : "logo-tile"}
            style={{ ["--ring" as string]: l.color }}
            aria-pressed={on}
            aria-label={l.name}
            onClick={() => pick(i)}
          >
            <img src={l.logo} alt="" />
            <span className="logo-name">{l.name}</span>
          </button>
        );
      })}
    </div>
  );
}
