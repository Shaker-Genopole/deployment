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

# multi-tier deployment: the user's own draw.io page (Shaker - MultiTier Details) with larger text; the paper and the site
# share one diagram; scripts/figures/multitier.drawio is a copy of article/advance/figures/multitier.drawio.

