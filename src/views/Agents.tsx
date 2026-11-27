import { agentSteps, figures } from "../content";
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
      <p className="callout">
        Each intent yields a chain of status records, plan, validation result and executed request. These measurements (latency, availability, sampling rate)
        are the inputs from which the circuits prove SLA compliance.
      </p>
    </Section>
  );
}
