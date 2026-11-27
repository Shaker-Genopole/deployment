import { figures, layers } from "../content";
import { Figure, FigureRow } from "../components/Figure";
import { Section, Tile } from "../components/ui";

export function Architecture() {
  return (
    <Section title="Edge-cloud AIoT architecture" lede="From ESP32 sensors in the hospital to encrypted, access-controlled health data on Walrus.">
      <div className="split">
        <Figure item={figures.overview} />
        <div className="layer-stack">
          {layers.map((c) => (
            <Tile key={c.title} card={c} />
          ))}
          <Figure item={figures.layers} />
        </div>
      </div>
      <FigureRow items={[figures.pipeline, figures.multitier, figures.topology]} />
      <Figure item={figures.microservice} />
    </Section>
  );
}
