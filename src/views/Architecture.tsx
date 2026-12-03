import { components, figures, layers } from "../content";
import { Figure, FigureRow } from "../components/Figure";
import { Section, Tile } from "../components/ui";

export function Architecture() {
  return (
    <Section title="Edge-cloud AIoT architecture" lede="From ESP32 sensors in the hospital to SLA settlement on chain: identities stay in the hospital, only commitments and proofs leave it.">
      <div className="split">
        <Figure item={figures.architecture} />
        <div className="layer-stack">
          {layers.map((c) => (
            <Tile key={c.title} card={c} />
          ))}
          <Figure item={figures.layers} />
        </div>
      </div>
      <h3 className="sub">Implemented services</h3>
      <div className="grid g4">
        {components.map((c) => (
          <Tile key={c.title} card={c} />
        ))}
      </div>
      <FigureRow items={[figures.deployment, figures.overview]} />
      <Figure item={figures.microservice} />
    </Section>
  );
}
