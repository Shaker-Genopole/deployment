import { agentCrew, agentSteps, figures } from "../content";
import { Figure, FigureRow } from "../components/Figure";
import { Section } from "../components/ui";

export function Agents() {
  const [monitor, orchestrate, validate, execute] = figures.agents;
  return (
    <Section title="AI agents for user intents" lede="Users state an intent in natural language; agents act only through MCP tools that enforce the security policy.">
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
      <FigureRow items={[monitor, orchestrate]} />
      <FigureRow items={[validate, execute]} />
      <h3 className="sub">Implemented crew: Monitor, Orchestrate, Validate, Execute</h3>
      <p>
        Like the MAPE-K loop of <a href="https://llmthings.github.io/demo/">LLMThings</a>, each stage is a specialised agent with access to specific tools,
        coordinated in sequence over one stdio MCP server. The first three stages are Claude agents driven by the Anthropic tool runner. The last is plain
        code: no model ever holds a tool that changes a device, so a wrong plan or an injected instruction in a device name cannot act unless it passes
        validation.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Runs as</th>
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
        <code>zk-sla-agents "Bed 03 sleeps until 06:00: save battery on the sensors the SLA allows"</code>
      </pre>
      <p className="callout">
        Each intent yields a chain of status records, plan, validation result and executed request. These measurements (latency, availability, sampling rate)
        are the inputs from which SLA compliance is proven.
      </p>
    </Section>
  );
}
