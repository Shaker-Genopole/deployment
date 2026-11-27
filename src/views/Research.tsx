import { figures, tex } from "../content";
import { Figure, FigureRow } from "../components/Figure";
import { Tex } from "../components/Tex";
import { Section } from "../components/ui";

export function Research() {
  return (
    <Section title="Proposed solution" lede="Prove the SLA, not the data.">
      <div className="grid g2">
        <div>
          <h3>zk-SNARK Groth16 on Sui</h3>
          <p>
            A private witness <Tex>w</Tex> (telemetry, device identifiers, configuration) is bound to a public commitment with a salt <Tex>s</Tex>, and the
            circuit proves an SLA relation <Tex>R</Tex>:
          </p>
          <Tex block>{tex.commitment}</Tex>
          <p>
            The SLA contract accepts a Groth16 proof <Tex>{String.raw`\pi = (A, B, C)`}</Tex> over BN254 if and only if
          </p>
          <Tex block>{tex.pairing}</Tex>
          <p className="callout">
            Verification is native to Sui, so its on-chain cost does not grow with circuit size, and every decision leaves an immutable, auditable record.
          </p>
        </div>
        <div className="stack">
          <div className="tile teal">
            <h3>Scenario 1: SLA compliance verification</h3>
            <p>
              The provider proves that agreed thresholds hold over a window of <Tex>T</Tex> samples, e.g. ECG latency ≤ 2 s, ECG availability ≥ 99 %, glucose
              update every ≤ 5 min.
            </p>
            <Tex block>{tex.compliance}</Tex>
          </div>
          <div className="tile mag">
            <h3>Scenario 2: SLA resource negotiation</h3>
            <p>
              A consumer checks that the provider's offer meets minimum storage, maximum latency and maximum cost, without the provider disclosing its internal
              infrastructure.
            </p>
          </div>
        </div>
      </div>
      <FigureRow items={[figures.zkSequence, figures.zkQuery]} />
      <Figure item={figures.zkCircuit} />
    </Section>
  );
}
