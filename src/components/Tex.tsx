import katex from "katex";
import "katex/dist/katex.min.css";
import { useMemo } from "react";

interface TexProps {
  children: string;
  block?: boolean;
}

/** Renders a LaTeX string with KaTeX, inline or as a display block. */
export function Tex({ children, block = false }: TexProps) {
  const html = useMemo(() => katex.renderToString(children, { displayMode: block, throwOnError: false }), [children, block]);
  return block ? <div className="math" dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />;
}
