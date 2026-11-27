import { useState, type MouseEvent } from "react";
import type { HeroLogo } from "../content";

/**
 * Hero visual: the campus photo inside a hexagon (the project mark) with a live
 * heartbeat trace. The partner institutions sit on its lower vertices as round
 * network nodes. The first click makes a node beat and ripple and shows its name;
 * clicking the active node (or its name) opens the institution's website.
 */
export function HeroVisual({ photo, alt, logos }: { photo: string; alt: string; logos: HeroLogo[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [beat, setBeat] = useState(0);

  const onClick = (i: number) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (active === i) return; // already active: follow the link
    e.preventDefault();
    setActive(i);
    setBeat((b) => b + 1); // restarts the heartbeat animation
  };

  return (
    <div className={active === null ? "hex-stage" : "hex-stage has-active"}>
      <div className="photo-hex">
        <div className="photo-hex-inner">
          <img src={photo} alt={alt} width={640} height={640} />
          <svg className="ecg" viewBox="0 0 100 100" aria-hidden="true">
            <polyline className="ecg-base" points="0,72 27,72 33,61 40,86 49,47 56,72 100,72" pathLength={100} />
            <polyline className="ecg-pulse" points="0,72 27,72 33,61 40,86 49,47 56,72 100,72" pathLength={100} />
          </svg>
        </div>
      </div>
      <span className="hex-dot" aria-hidden="true" />
      <span className="hex-dot" aria-hidden="true" />
      <span className="hex-dot" aria-hidden="true" />
      {logos.map((l, i) => {
        const on = active === i;
        return (
          <a
            key={on ? `${l.name}-${beat}` : l.name}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className={on ? "logo-node active" : "logo-node"}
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
