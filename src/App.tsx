import { lazy, Suspense, useEffect, useRef, type ComponentType } from "react";
import { heroLogos, project } from "./content";
import { LightboxProvider } from "./components/Lightbox";
import { href, routes, useRoute, type RouteId } from "./router";

// Each view is its own chunk, fetched on first visit (KaTeX only loads with the Research view).
const views: Record<RouteId, ComponentType> = {
  overview: lazy(() => import("./views/Overview").then((m) => ({ default: m.Overview }))),
  research: lazy(() => import("./views/Research").then((m) => ({ default: m.Research }))),
  architecture: lazy(() => import("./views/Architecture").then((m) => ({ default: m.Architecture }))),
  agents: lazy(() => import("./views/Agents").then((m) => ({ default: m.Agents }))),
  timeline: lazy(() => import("./views/Timeline").then((m) => ({ default: m.Timeline }))),
  evaluation: lazy(() => import("./views/Evaluation").then((m) => ({ default: m.Evaluation }))),
  team: lazy(() => import("./views/Team").then((m) => ({ default: m.Team }))),
};

export function App() {
  const route = useRoute();
  const navRef = useRef<HTMLElement>(null);
  const first = useRef(true);
  const View = views[route];
  const index = routes.findIndex((r) => r.id === route);
  const prev = routes[index - 1];
  const next = routes[index + 1];

  useEffect(() => {
    document.title = `${routes[index].label} · ${project.short}`;
    if (first.current) {
      first.current = false;
      return;
    }
    // Keep the tab bar in view when switching views below the hero.
    const nav = navRef.current;
    if (nav && window.scrollY > nav.offsetTop) window.scrollTo({ top: nav.offsetTop, behavior: "smooth" });
  }, [route, index]);

  return (
    <LightboxProvider>
      <header className="topbar">
        <div className="wrap">
          <a className="brand" href={href("overview")}>
            <img className="brand-mark" src={`${import.meta.env.BASE_URL}logo.svg`} alt="" width={40} height={46} />
            <span className="brand-text">
              <strong>{project.short}</strong>
              <span>{project.programme} · IBISC Laboratory</span>
            </span>
          </a>
          <a className="gh" href={project.repoUrl}>
            GitHub
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <div className="hero-card">
            <div className="hero-body">
              <p className="programme">
                <span className="programme-badge">{project.programme}</span>
              </p>
              <h1>
                Zero-Knowledge Smart Contracts for <em>Service-Level Agreements</em> in Microservice-Based Healthcare Edge-to-Cloud IoT Deployments
              </h1>
              <p className="authors">
                {project.authors.map((a, i) => (
                  <span key={a.name}>
                    {i > 0 && " · "}
                    {a.name}
                    <sup>{a.aff.join(",")}</sup>
                  </span>
                ))}
              </p>
              <ol className="affil">
                {project.affiliations.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ol>
              <div className="eyebrow">
                {project.tags.map((t) => (
                  <span key={t} className="pill">
                    {t}
                  </span>
                ))}
              </div>
              <div className="btn-row">
                <a className="btn primary" href={href("timeline")}>
                  Project timeline
                </a>
                <a className="btn ghost" href={href("research")}>
                  Explore the research
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="photo-ring">
                <img src={project.heroPhoto} alt={project.heroPhotoAlt} width={640} height={640} />
              </div>
              <div className="logo-tiles">
                {heroLogos.map((l) => (
                  <div className="logo-tile" key={l.name}>
                    <img src={l.logo} alt={l.name} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav className="subnav" aria-label="Sections" ref={navRef}>
        <div className="wrap">
          <div className="bar">
            <ul role="tablist">
              {routes.map((r) => (
                <li key={r.id}>
                  <a role="tab" aria-selected={r.id === route} className={r.id === route ? "active" : undefined} href={href(r.id)}>
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn solid" href={project.shakerUrl}>
              Shaker #19
            </a>
          </div>
        </div>
      </nav>

      <main className="wrap">
        <Suspense fallback={<div className="section loading">Loading…</div>}>
          <div className="view" key={route}>
            <View />
          </div>
        </Suspense>
        <div className="pager">
          {prev ? (
            <a className="btn outline" href={href(prev.id)}>
              ← {prev.label}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a className="btn solid" href={href(next.id)}>
              {next.label} →
            </a>
          )}
        </div>
      </main>

      <footer>
        <div className="wrap">
          <div>
            <p>
              <b>{project.short}</b> · {project.programme} · IBISC Laboratory, Université Évry Paris-Saclay
            </p>
            <p>
              Website source on <a href={project.repoUrl}>GitHub</a>.
            </p>
          </div>
          <div>
            <p>
              Campus photo: Plindenbaum, “Centre National de Génotypage”, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Centre_National_de_Genotypage.jpg">Wikimedia Commons</a>; cropped.
            </p>
            <p>Logos belong to their respective institutions.</p>
          </div>
        </div>
      </footer>
    </LightboxProvider>
  );
}
