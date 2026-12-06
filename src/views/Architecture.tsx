import { components, figures, layers, periodSteps } from "../content";
import { Figure, Media } from "../components/Figure";
import { Section, Tile } from "../components/ui";

// Follows the article's "Architecture and Implementation" section: layers, the seven steps of a period, then each part.
// Wide diagrams take the full width; portrait and square ones sit beside the text they illustrate.
export function Architecture() {
  return (
    <>
      <Section title="Architecture" lede="Users, blockchain, AI agents for SLA management, and edge-to-cloud computing over the hospital's ESP32-based devices.">
        <Figure item={figures.layers} />
        <Media item={figures.architecture} weight={0.7}>
          <h3>One SLA period in seven steps</h3>
          <ol className="period-steps">
            {periodSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Media>
      </Section>

      <Section title="Implementation" lede="Dockerised edge-cloud microservices, device management on AWS IoT Core, and AI agents for SLA management that act on devices through MCP.">
        <Figure item={figures.overview} />
        <Media item={figures.multitier} side="left" weight={1.45}>
          <div className="stack">
            {layers.map((c) => (
              <Tile key={c.title} card={c} />
            ))}
          </div>
        </Media>
        <Media item={figures.deployment} weight={1.05}>
          <h3>Deployed services</h3>
          <div className="stack">
            {components.map((c) => (
              <Tile key={c.title} card={c} />
            ))}
          </div>
        </Media>
        <Figure item={figures.microservice} />
      </Section>
    </>
  );
}
