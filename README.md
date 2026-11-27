# ZK-SLA Health: Project Website

Public website of the [Shaker Genopole](https://genopole.agorize.com/en/challenges/shaker-19) (Edition #19, 2026) research project *Zero-Knowledge Smart Contracts for Service-Level Agreements in Healthcare Edge-Cloud AIoT* (IBISC Laboratory, Université d'Évry Paris-Saclay).

**Live:** https://shaker-genopole.github.io/deployment/

The site is static (HTML, CSS, a little JavaScript; KaTeX and Google Fonts from CDNs) and is deployed by [`.github/workflows/pages.yml`](.github/workflows/pages.yml) on every push to `main`. The paper and figures live in the project repository, [Shaker-Genopole/article](https://github.com/Shaker-Genopole/article).

```
├── index.html
└── assets/
    ├── css/style.css
    ├── js/main.js        # KaTeX rendering, figure lightbox, section highlighting
    ├── figures/          # PNG renders of the paper's architecture diagrams
    ├── logos/            # Partner logos
    └── img/              # Campus photo, background pattern
```

Preview locally:

```bash
python -m http.server 8000
```

*Campus photo: Plindenbaum, "Centre National de Génotypage", [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Centre_National_de_Genotypage.jpg). Logos belong to their institutions.*
