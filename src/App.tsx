import { lazy, Suspense, useEffect, useRef, type ComponentType } from "react";
import { heroLogos, project } from "./content";
import { HeroVisual } from "./components/HeroVisual";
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

/** The Demo button: open the overview and scroll to the recorded walkthroughs. */
function showDemo() {
  window.setTimeout(() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" }), 120);
}

export function App() {
  const route = useRoute();
  const navRef = useRef<HTMLElement>(null);
  const first = useRef(true);
  const View = views[route];
  const index = routes.findIndex((r) => r.id === route);
  const prev = routes[index - 1];
  const next = routes[index + 1];

  useEffect(() => {
    document.title = `${project.short}: ${routes[index].label}`;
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
              <span>{project.programme} at the IBISC Laboratory</span>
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
                    {i > 0 && (i === project.authors.length - 1 ? " and " : ", ")}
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
                <a className="btn primary" href={href("overview")} onClick={showDemo}>
                  <svg className="ico-sm" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M8 5.5v13l11-6.5z" />
                  </svg>
                  Demo
                </a>
                <a className="btn ghost" href={href("research")}>
                  <svg className="ico-sm" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M6 2h9l5 5v15H6zm8 1.5V8h4.5M9 12h8v1.5H9zm0 4h8v1.5H9z" />
                  </svg>
                  Paper
                </a>
                <a className="btn ghost" href={project.codeUrl}>
                  <svg className="ico-sm" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M8.6 16.6 4 12l4.6-4.6L10 8.8 6.8 12l3.2 3.2zm6.8 0L14 15.2l3.2-3.2L14 8.8l1.4-1.4L20 12z" />
                  </svg>
                  Code
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <HeroVisual photo={project.heroPhoto} alt={project.heroPhotoAlt} logos={heroLogos} />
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
              <b>{project.short}</b>, a {project.programme} project at the IBISC Laboratory, Université Évry Paris-Saclay
            </p>
            <p>
              Website source on <a href={project.repoUrl}>GitHub</a>.
            </p>
          </div>
          <div>
            <p>
              Campus photo: Genopole building in Évry-Courcouronnes, via{" "}
              <a href="https://mesinfos.fr/content/articles/009/A180009/initial-genopole-evry-courcouronnes-start-ups.jpg">mesinfos.fr</a>; cropped.
            </p>
            <p>Logos belong to their respective institutions.</p>
          </div>
        </div>
      </footer>
    </LightboxProvider>
  );
}
