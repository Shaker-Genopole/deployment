"""Draw the site-only diagrams (AI data pipeline, multi-tier deployment) in the paper's style.

Uses the paper's draw.io helper so boxes, layers and arrows look the same as in the
architecture figures. Arrows never cross a title: layer titles sit away from every edge.
Usage: python scripts/make_figures.py   then export each .drawio to public/figures/*.png
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "article", "advance", "tools"))
from drawio import Diagram  # noqa: E402

OUT = os.path.join(HERE, "figures")
os.makedirs(OUT, exist_ok=True)


def port(ex=None, ey=None, nx=None, ny=None):
    s = ""
    if ex is not None:
        s += f"exitX={ex};exitY={ey};exitDx=0;exitDy=0;"
    if nx is not None:
        s += f"entryX={nx};entryY={ny};entryDx=0;entryDy=0;"
    return s


def title_bottom(d):
    """Move the title of the container just drawn to its bottom edge."""
    d.cells[-1] = d.cells[-1].replace("verticalAlign=top;", "verticalAlign=bottom;spacingBottom=8;")


# ------------------------------------------------------------------ AI data pipeline
# Layer titles sit top-left (bottom-left for the protocol layer); every arrow runs right of them.
d = Diagram("site-pipeline")
d.container("Edge (local machines)", "red", 20, 20, 800, 150)
devs = [d.box(f"Edge device {i + 1}", "", "red", 215 + 210 * i, 75, 150, 70, size=19) for i in range(3)]
d.container("Protocols", "yellow", 20, 230, 800, 150)
title_bottom(d)
http = d.box("HTTP / WebSocket", "", "purple", 370, 270, 260, 60, size=19)
d.edge(devs[0], http, extra=port(0.5, 1, 0, 0.5), points=[(290, 300)])
d.edge(devs[1], http, "forward data", extra=port(0.5, 1, 0.5, 0), offset=(-70, 0), pos=-0.4)
d.edge(devs[2], http, extra=port(0.5, 1, 1, 0.5), points=[(710, 300)])

d.container("AI data processing pipeline", "green", 20, 440, 800, 440)
stages = [("Data ingestion", "", 490, 60), ("Data preprocessing", "cleaning, aggregation, features", 580, 80),
          ("AI processing", "LLM reasoning and monitoring", 695, 80), ("Data post-processing", "", 810, 55)]
nodes = [d.box(t, s, "blue", 330, y, 340, h, size=19) for t, s, y, h in stages]
d.edge(http, nodes[0])
for a, b in zip(nodes, nodes[1:]):
    d.edge(a, b)

d.container("Execution layer", "purple", 20, 940, 800, 230)
mcp = d.box("MCP execution", "", "teal", 330, 995, 340, 60, size=19)
vis = d.box("Visualisation and storage", "", "teal", 330, 1090, 340, 60, size=19)
d.edge(nodes[-1], mcp)
d.edge(mcp, vis)
d.write(os.path.join(OUT, "pipeline.drawio"), 840, 1190)

# ------------------------------------------------------------------ multi-tier deployment
d = Diagram("site-multitier")
d.container("Cloud environment", "blue", 360, 20, 620, 440)
registry = d.box("Docker registry", "AI model images", "orange", 700, 90, 240, 100, size=19)
servers = d.box("Cloud servers", "run the tiers", "yellow", 380, 340, 240, 100, size=19)

d.container("Edge machines", "purple", 20, 200, 300, 260)
edge_box = d.cells[-1].split('"')[1]
for i in range(3):
    d.box(f"Edge node {i + 1}", "", "purple", 60, 270 + 55 * i, 220, 42, size=17)

d.container("AI application (multi-tier)", "grey", 20, 540, 960, 300)
title_bottom(d)
tiers = d.cells[-1].split('"')[1]
for k, (x, colour) in enumerate(((60, "yellow"), (520, "teal"))):
    d.container(f"Tier {k + 1} (Docker instance)", colour, x, 560, 420, 210, align="center")
    d.box("AI model", "", "red", x + 30, 620, 165, 120, size=18)
    d.box("AI model", "", "red", x + 225, 620, 165, 120, size=18)

d.edge(registry, edge_box, "1. pull image", extra=port(0, 0.5, 1, 0.2), points=[(340, 140), (340, 252)], pos=0.2)
d.edge(registry, servers, "2. deploy containers", extra=port(0.5, 1, 1, 0.5), points=[(820, 390)], pos=0.6)
d.edge(edge_box, servers, "data", extra=port(1, 0.73, 0, 0.5))
d.edge(tiers, servers, "3. tiers run on", extra=port(0.5, 0, 0.5, 1), offset=(80, 0))
d.write(os.path.join(OUT, "multitier.drawio"), 1000, 860)

