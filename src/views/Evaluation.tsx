import { kpis } from "../content";
import { Section } from "../components/ui";

export function Evaluation() {
  return (
    <Section title="Evaluation plan" lede="Prototype on a blockchain network with ESP32 sensors and edge servers. All values are still to be measured.">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>KPI</th>
              <th>Metric</th>
              <th>Measurement method</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {kpis.map((k) => (
              <tr key={k.name}>
                <td>{k.name}</td>
                <td>{k.metric}</td>
                <td>{k.method}</td>
                <td>
                  <span className="tbd">to measure</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
