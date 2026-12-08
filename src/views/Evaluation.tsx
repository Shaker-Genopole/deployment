import { figures, kpis, relations } from "../content";
import { Figure, FigureRow } from "../components/Figure";
import { Section } from "../components/ui";

const headline = [
  { value: "0.74 s", label: "proof per SLA period" },
  { value: "19 ms", label: "verification" },
  { value: "192 B", label: "proof size" },
  { value: "1,340/1,340", label: "tampered proofs rejected" },
];

export function Evaluation() {
  return (
    <Section
      title="Evaluation results"
      lede="Measured on 268 SLA periods built from two public Kaggle IoT datasets, on one laptop (AMD Ryzen 7 250, 16 threads, 30 GB RAM, snarkjs 0.7.6). Settlement was replayed on the Sui testnet; edge energy is a datasheet estimate for an ESP32 gateway."
    >
      <div className="stats">
        {headline.map((s) => (
          <div className="stat" key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <h3 className="sub">Circuit size and cost per phase</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Phase</th>
              <th>R1CS constraints</th>
              <th>Prove (ms)</th>
              <th>Size (B)</th>
              <th>Gas (SUI)</th>
              <th>Verified</th>
            </tr>
          </thead>
          <tbody>
            {relations.map((r) => (
              <tr key={r.name}>
                <td>{r.name}</td>
                <td>{r.r1cs}</td>
                <td>{r.prove}</td>
                <td>{r.size}</td>
                <td>{r.gas}</td>
                <td>
                  <span className="done">{r.ok}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        On the Sui testnet all 268 periods settled: 80 agreements, 1,087 transactions and 420 proofs checked by sui::groth16. Computation is a
        flat 0.001 SUI per call; a period costs 0.0063 SUI (attestation 0.0033, proof 0.0030) and opening an agreement 0.0104. Proofs settled
        3.0 s after the period end at the median (p95 4.8 s), and all 320 tampered calls were rejected on chain.
      </p>
      <Figure item={figures.suiTestnet} />
      <Figure item={figures.evalProving} />
      <FigureRow items={[figures.evalScaling, figures.evalAccuracy]} />
      <h3 className="sub">Device circuits for the AI agents</h3>
      <p>
        Four smaller circuits let an AI agent or a third-party device API check a device without seeing the deployment: the device lies in
        a committed ward zone, its IP address is on the hospital's allowlist, a camera sustained 720 Mbps in 95 % of its windows, and the
        agent holds a scoped, single-use credential for the action. With 1,312 to 6,131 constraints they prove in 178 to 496 ms and verify
        in about 19 ms. Sixteen worker processes gain at most 1.7×, because one snarkjs proof already uses every thread.
      </p>
      <Figure item={figures.deviceCircuits} />
      <h3 className="sub">Compared with other systems</h3>
      <FigureRow items={[figures.compareProofSize, figures.compareCost]} />
      <Figure item={figures.compareSla} />
      <p>
        A compliance proof takes 741 ms to prove and 19 ms to verify, in the range of zk-IoT's proofs (694 and 777 ms, 19 and 22 ms). At 192 B it is smaller
        than the universal-setup alternatives (624 B and 880 B) and the ≈ 2 KB range proofs of Yang et al. On Ethereum, a verifier with eight public inputs
        needs 264,980 gas, and the verifier of Luong et al. 818,785 gas; on Sui, a native call verifies a period proof for 0.0030 SUI ($0.0018), over 200 times less than the Ethereum verifier at 1 gwei ($0.39). Timings
        come from different machines and circuits, so these figures compare orders of magnitude, not a benchmark.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>KPI</th>
              <th>Result</th>
              <th>How it was measured</th>
            </tr>
          </thead>
          <tbody>
            {kpis.map((k) => (
              <tr key={k.name}>
                <td>{k.name}</td>
                <td>{k.measured ? <span className="done">{k.value}</span> : <span className="tbd">to measure</span>}</td>
                <td>{k.method}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="lede">
        Decision agreement is below 100 % because each proof checks the latency quorum on 32 of 48 samples per period; periods near the latency bound can flip.
        Proving the full sample count removes this gap.
      </p>
    </Section>
  );
}
