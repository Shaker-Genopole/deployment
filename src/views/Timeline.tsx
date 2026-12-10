import type { CSSProperties } from "react";
import { achievements, months, phases, yearSplit } from "../content";
import { Carousel } from "../components/Carousel";
import { Section } from "../components/ui";

export function Timeline() {
  const cols = { "--months": months.length } as CSSProperties;
  return (
    <>
      <Section title="Project timeline" lede="Shaker Genopole Program 2026: six consecutive phases from June 2026 to September 2027.">
        <div className="gantt-wrap">
          <div className="gantt" role="table" aria-label="Project timeline" style={cols}>
            <div className="grow years" role="row">
              <span />
              <span style={{ gridColumn: `2 / ${yearSplit + 2}` }}>2026</span>
              <span style={{ gridColumn: `${yearSplit + 2} / -1` }}>2027</span>
            </div>
            <div className="grow hd" role="row">
              <span>Phase</span>
              {months.map((m, i) => (
                <span key={i}>{m}</span>
              ))}
            </div>
            {phases.map((p, i) => (
              <div className="grow" role="row" key={p.name}>
                <div className="task">
                  <span className="num">{i + 1}</span>
                  <span>
                    {p.name}
                    <small>{p.dates}</small>
                  </span>
                </div>
                <div className={`bar b${i + 1}`} style={{ gridColumn: `${p.start + 2} / ${p.end + 3}` }} title={p.dates} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Achievements" lede="Awards, talks and programme events along the way.">
        <Carousel items={achievements} />
      </Section>

      <Section title="Milestones and events" lede="What each phase delivers, and where the work is presented.">
        <div className="phase-grid">
          {phases.map((p, i) => (
            <article className="phase" key={p.name}>
              <header>
                <span className="num">{i + 1}</span>
                <div>
                  <span className="dates">{p.dates}</span>
                  <h3>{p.name}</h3>
                </div>
              </header>
              <ul>
                {p.events.map((e) => (
                  <li key={e.title}>
                    <b>{e.title}</b>
                    <span>{e.text}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
