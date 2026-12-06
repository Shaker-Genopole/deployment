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
            ≤ 5 min. The thresholds and each period's outcome stay hidden: the chain sees one proof per period either way, and only the totals when the
            agreement closes.
          </p>
        </div>
        <div className="tile mag">
          <h3>Scenario 2: SLA resource negotiation</h3>
          <p>
            A consumer checks that the provider's offer meets minimum storage, maximum latency and maximum cost, without the provider disclosing its internal
            infrastructure. The hospital's request goes on chain only as a commitment.
          </p>
        </div>
      </div>
      <div className="tile plum" style={{ marginTop: 16 }}>
        <h3>What an observer of the blockchain cannot trace</h3>
        <p>
          <b>Which hospital:</b> each agreement and request uses a fresh address, paid for by a shared relayer. <b>What it needs:</b> thresholds and
          requests are Poseidon commitments. <b>What happens in the ward:</b> every period is proven whether it met the SLA or not, outcomes enter a hidden
          counter, no sample counts are published, and the escrow is settled once from the totals.
        </p>
      </div>
      <Figure item={figures.zkSequence} />
      <FigureRow items={[figures.pipeline, figures.multitier, figures.topology]} />
    </Section>
  );
}
