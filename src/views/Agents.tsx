import { agentCrew, agentSteps, figures } from "../content";
import { Figure } from "../components/Figure";
import { Section } from "../components/ui";

export function Agents() {
  const [sense, control, verify, actuate] = figures.agents;
  return (
    <Section title="AI agents for SLA management" lede="Users state an intent in natural language; AI agents, built on any LLM, close a feedback control loop on the SLA. They act only through MCP tools, and see device handles and proof verdicts, never identities, IP addresses or positions.">
      <Figure item={figures.mcp} />
      <h3 className="sub">Use case: following a patient along a corridor</h3>
      <ol className="steps">
        {agentSteps.map((s) => (
          <li className="step" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <Figure item={sense} />
      <Figure item={control} />
      <Figure item={verify} />
      <Figure item={actuate} />
      <h3 className="sub">Implemented crew: a feedback control loop of Sense, Control, Verify, Actuate</h3>
      <p>
        The crew runs a feedback control loop, not the MAPE-K loop of <a href="https://llmthings.github.io/demo/">LLMThings</a>. The setpoint is the
        staff intent within the signed SLA terms, and the plant is the ward's device fleet. Sense measures the devices and the SLA KPIs, Control turns the
        error into the smallest corrective plan, Verify checks each step against the SLA before anything acts, and Actuate applies the verified steps in a
        virtual simulated environment of the ward. Sense then measures again, and the loop repeats until Control finds no error left.
      </p>
      <p>
        We expect the loop to adapt better to SLA management than MAPE-K for three reasons; a measured comparison is still to come. Its error is measured on the same KPIs (latency, availability, sampling
        rate) that the compliance proof later checks, so the loop and the audit agree on what compliance means. Each step is verified against the SLA
        before it acts, so a breach is prevented rather than repaired. And the loop closes on a fresh measurement, so a partial or rejected action is
        corrected in the next round. Sense, Control and Verify are AI agents. Actuate is not a model: no AI agent ever holds a tool that changes a
        device, so a wrong plan or an injected instruction in a device name cannot act unless it passes verification.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Element</th>
              <th>Actor</th>
              <th>Tools it may call</th>
              <th>Hands on</th>
            </tr>
          </thead>
          <tbody>
            {agentCrew.map((a) => (
              <tr key={a.role}>
                <td>
                  <b>{a.role}</b>
                </td>
                <td>{a.kind}</td>
                <td>
                  <code>{a.tools}</code>
                </td>
                <td>{a.output}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <pre className="cmd">
        <code>ai-agents "Bed 03 sleeps until 06:00: save battery on the sensors the SLA allows"</code>
      </pre>
      <p className="callout">
        Each round of the loop yields a chain of measurement, plan, verdict and actuated request. These measurements (latency, availability, sampling rate)
        are the inputs from which SLA compliance is proven.
      </p>
    </Section>
  );
}
