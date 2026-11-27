<p align="center">
  <img src="design/logo-lockup.png" alt="Smart Intelligent System" width="70%">
</p>

# Smart Intelligent System: Project Website

Website of the [Shaker Genopole Program 2026](https://genopole.agorize.com/en/challenges/shaker-19) research project *Zero-Knowledge Smart Contracts for Service-Level Agreements in Microservice-Based Healthcare Edge-to-Cloud IoT Deployments* (IBISC Laboratory, Université Évry Paris-Saclay). The paper and figures live in [Shaker-Genopole/article](https://github.com/Shaker-Genopole/article).

The site is a React + TypeScript single-page app built with Vite. Views (Overview, Research, Architecture, AI Agents, Timeline, Evaluation, Team) switch through hash routes such as `#/timeline` without reloading the page, and each view is loaded on first visit.

## Project Structure

```
deployment/
├── src/
│   ├── content.ts          # All text and data: edit here to update the site
│   ├── App.tsx             # Header, hero, tab bar, pager, footer
│   ├── router.ts           # Hash routes
│   ├── views/              # One component per tab
│   ├── components/         # Figure rows, lightbox, KaTeX, achievements carousel
│   └── styles.css          # Évry / IBISC / Paris-Saclay palette
├── public/                 # Figures, logos, achievement photos, hero photo (img/hero.jpg)
├── design/                 # logo.drawio source and its SVG/PNG exports
├── index.html
└── .github/workflows/pages.yml   # Build and deploy to GitHub Pages on push to main
```

## Development

```bash
npm install
npm run dev        # http://localhost:5173 with hot reload
npm run build      # type-check and build to dist/
npm run preview    # serve dist/
```

Common updates, all in `src/content.ts`:

| To change | Edit |
|---|---|
| Timeline phases, milestones and events | `phases` |
| Achievements carousel (one photo and one link per event) | `achievements` |
| Team, partners, references | `people`, `partners`, `references` |
| Hero photo | replace `public/img/hero.jpg` |
| Logo | edit `design/logo.drawio`, export page 1 to `public/logo.svg` |

## Credits

Campus photo: Plindenbaum, "Centre National de Génotypage", [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Centre_National_de_Genotypage.jpg). JDSE 2026 photos: [IBISC Laboratory](https://www.ibisc.univ-evry.fr/anais-sadoudi-et-huyen-trang-le-recoivent-le-best-presentation-award-a-la-jdse-2026-english-version-below/). Logos belong to their institutions.
