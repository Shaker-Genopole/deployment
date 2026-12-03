import { figures, kpis } from "../content";
import { Figure, FigureRow } from "../components/Figure";
import { Section } from "../components/ui";

const headline = [
  { value: "0.79 s", label: "proof per SLA period" },
  { value: "17 ms", label: "verification" },
  { value: "192 B", label: "proof size" },
  { value: "128/128", label: "SLA breaches caught" },
];

export function Evaluation() {
  return (
    <Section
      title="Evaluation results"
      lede="Measured on 268 SLA periods built from public IoT health traces, on one laptop (16 threads, 30 GB RAM). On-chain cost and edge energy come next."
    >
      <div className="stats">
        {headline.map((s) => (
          <div className="stat" key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <FigureRow items={[figures.evalProving, figures.evalScaling]} />
      <FigureRow items={[figures.evalAccuracy, figures.evalLoad]} />
      <h3 className="sub">Compared with other systems</h3>
      <Figure item={figures.comparePerformance} />
      <FigureRow items={[figures.compareProofSize, figures.compareCost]} />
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
