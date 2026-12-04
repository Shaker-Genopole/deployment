import { components, figures, layers, periodSteps } from "../content";
import { Figure, FigureRow } from "../components/Figure";
import { Section, Tile } from "../components/ui";

// Follows the article's "Architecture and Implementation" section: layers, the seven steps of a period, then each part.
export function Architecture() {
  return (
    <>
      <Section title="Architecture" lede="Users, blockchain, AI agents for SLA management, and edge-to-cloud computing over the hospital's ESP32-based devices.">
        <Figure item={figures.layers} />
        <h3 className="sub">One SLA period in seven steps</h3>
        <div className="split">
          <ol className="period-steps">
            {periodSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <Figure item={figures.architecture} />
        </div>
      </Section>

      <Section title="Implementation" lede="Dockerised edge-cloud microservices, device management on AWS IoT Core, and AI agents for SLA management that act on devices through MCP.">
        <div className="grid g4">
          {layers.map((c) => (
            <Tile key={c.title} card={c} />
          ))}
        </div>
        <FigureRow items={[figures.multitier, figures.deployment]} />
        <Figure item={figures.microservice} />
        <h3 className="sub">Deployed services</h3>
        <div className="grid g4">
          {components.map((c) => (
            <Tile key={c.title} card={c} />
          ))}
        </div>
        <Figure item={figures.overview} />
      </Section>
    </>
  );
}
