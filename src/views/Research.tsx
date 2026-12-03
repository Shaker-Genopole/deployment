import { figures } from "../content";
import { Figure, FigureRow } from "../components/Figure";
import { Section } from "../components/ui";

export function Research() {
  return (
    <Section title="Proposed solution" lede="Prove the SLA, not the data.">
      <div className="grid g2">
        <div className="tile teal">
          <h3>Scenario 1: SLA compliance verification</h3>
          <p>
            The provider shows that the agreed thresholds held over a monitoring window, e.g. ECG latency ≤ 2 s, ECG availability ≥ 99 %, glucose update every
            ≤ 5 min.
          </p>
        </div>
        <div className="tile mag">
          <h3>Scenario 2: SLA resource negotiation</h3>
          <p>
            A consumer checks that the provider's offer meets minimum storage, maximum latency and maximum cost, without the provider disclosing its internal
            infrastructure.
          </p>
        </div>
      </div>
      <Figure item={figures.zkSequence} />
      <FigureRow items={[figures.pipeline, figures.multitier, figures.topology]} />
    </Section>
  );
}
