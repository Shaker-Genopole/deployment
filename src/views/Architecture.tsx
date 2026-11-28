import { figures, layers } from "../content";
import { Figure } from "../components/Figure";
import { Section, Tile } from "../components/ui";

export function Architecture() {
  return (
    <Section title="Edge-cloud AIoT architecture" lede="From ESP32 sensors in the hospital to encrypted, access-controlled health data in decentralized storage.">
      <div className="split">
        <Figure item={figures.overview} />
        <div className="layer-stack">
          {layers.map((c) => (
            <Tile key={c.title} card={c} />
          ))}
          <Figure item={figures.layers} />
        </div>
      </div>
      <Figure item={figures.microservice} />
    </Section>
  );
}
