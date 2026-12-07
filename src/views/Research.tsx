import { figures } from "../content";
import { Figure, Media } from "../components/Figure";
import { Section } from "../components/ui";

// Each diagram sits beside the text that reads it, as on the Architecture page.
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

      <Figure item={figures.zkSequence} />
      <div className="grid g3">
        <div className="tile sky">
          <h3>1. Setup and private negotiation</h3>
          <p>
            The hospital and the provider both contribute to the trusted setup; the proving key goes to the provider's prover workers, the verifying key to the
            smart contract. Request and offer reach the chain only as commitments, with a proof that the offer meets the request.
          </p>
        </div>
        <div className="tile teal">
          <h3>2. Telemetry and evidence, every period</h3>
          <p>
            The edge gateway pseudonymises and signs each batch of readings, and at the end of the period commits to the window's data on chain.
          </p>
        </div>
        <div className="tile mag">
          <h3>3. SLA verification and settlement</h3>
          <p>
            A prover worker proves the period against the committed data; the contract checks the commitment and the Groth16 proof and adds the outcome to a
            hidden counter. The escrow is settled once, from the totals.
          </p>
        </div>
      </div>

      <Media item={figures.topology} side="left" weight={1.5}>
        <h3>From a clinician's intent to the ward</h3>
        <p>
          Medical staff state an intent, e.g. "which devices in the corridor can stream video?". AI agents for SLA management reason over it and hand the tasks
          to an MCP execution server, which reaches the ward's devices through the instrument gateway. Cameras, thermometers and access points report QoS back
          through edge servers to the cloud.
        </p>
        <div className="tile plum">
          <h3>What an observer of the blockchain cannot trace</h3>
          <p>
            <b>Which hospital:</b> each agreement and request uses a fresh address, paid for by a shared relayer. <b>What it needs:</b> thresholds and requests
            are Poseidon commitments. <b>What happens in the ward:</b> every period is proven whether it met the SLA or not, outcomes enter a hidden counter, no
            sample counts are published, and the escrow is settled once from the totals.
          </p>
        </div>
      </Media>

      <h3 className="sub">Edge-to-cloud architecture</h3>
      <Figure item={figures.pipeline} />
      <ol className="period-steps">
        <li>Ward devices (ESP32 sensors, cameras, access points) report through the network layer to the edge gateways.</li>
        <li>Tier 2 edge gateways sign and pseudonymise each batch; Tier 1 cloud nodes ingest it and run the prover workers.</li>
        <li>The AI agents (any LLM) run Sense, Control, Verify and Actuate on device handles and proof verdicts, never on raw identities.</li>
        <li>The evidence oracle attests each period's commitment on the blockchain layer.</li>
        <li>The SLA smart contract and the Groth16 verifier settle the agreement on the Sui ledger for consumer and provider.</li>
      </ol>
    </Section>
  );
}
