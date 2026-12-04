import { contributions, hiddenData, milestones, problems, project, stats } from "../content";
import { DemoVideos } from "../components/DemoVideos";
import { Section, Tile } from "../components/ui";

export function Overview() {
  return (
    <>
      <div id="demo">
        <Section title="Demo" lede="Seven use cases over the life of one agreement, from choosing a provider to a private audit.">
          <DemoVideos />
        </Section>
      </div>

      <Section title="Overview" lede="Verifiable quality of service for medical IoT, without revealing patients, devices, or deployment topology.">
        <p>
          Medical IoT devices continuously feed Electronic Health Records (EHRs), and hospitals depend on service-level agreements (SLAs) to guarantee
          latency, availability, and integrity. Today these agreements are enforced by centralized providers: the consumer cannot check compliance, and the
          provider sees the whole deployment.
        </p>
        <p>
          We place <b>zero-knowledge SLA smart contracts</b> between providers and consumers on a blockchain. The provider proves that the agreed quality of
          service held over measured telemetry, without revealing the telemetry itself; the contract then applies the agreed penalty or incentive. AI agents for SLA management turn the natural-language intents of medical staff into device actions through the{" "}
          <a href="https://modelcontextprotocol.io">Model Context Protocol</a> (MCP), and every intent leaves the traceable record that the proofs are built on.
        </p>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title={`${project.short}: one platform, three contributions`} lede={project.tagline}>
        <div className="grid g3">
          {contributions.map((c) => (
            <Tile key={c.title} card={c} />
          ))}
        </div>
      </Section>

      <Section title="Problem & motivation" lede="Why SLAs in healthcare IoT cannot be trusted as they are enforced today.">
        <div className="grid g4">
          {problems.map((c) => (
            <Tile key={c.title} card={c} />
          ))}
        </div>
        <h3 className="sub">Information that must stay hidden from providers</h3>
        <p>
          A provider that sees the full deployment, such as every camera position in a hospital, can locate unmonitored areas, interfere with devices, or sell
          the topology to third parties.
        </p>
        <ul className="chips hidden">
          {hiddenData.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </Section>

      <Section title="Expected results" lede="What the twelve-month Shaker programme delivers.">
        <div className="milestones">
          {milestones.map((m) => (
            <div className="milestone" key={m.title}>
              <b>{m.title}</b>
              {m.text}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
