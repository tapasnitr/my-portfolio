"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { edgesOf, type Diagram, type Flow } from "@/data/architecture";
import FlowPicker from "./FlowPicker";

const W = 190;
const H = 120;

export function DiagramSvg({ diagram, flow }: { diagram: Diagram; flow: Flow }) {
  const reduced = useReducedMotion();
  // on phones the diagram runs top to bottom so it fits without scrolling
  const [vertical, setVertical] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 640px)");
    const update = () => setVertical(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const cellW = vertical ? 156 : W;
  const cellH = vertical ? 90 : H;
  const cells = diagram.nodes.map((n) => ({ id: n.id, c: vertical ? n.row : n.col, r: vertical ? n.col : n.row }));
  const pos = Object.fromEntries(cells.map((n) => [n.id, { x: n.c * cellW + cellW / 2, y: n.r * cellH + cellH / 2 }]));
  const width = (Math.max(...cells.map((n) => n.c)) + 1) * cellW;
  const height = (Math.max(...cells.map((n) => n.r)) + 1) * cellH;
  const path = flow.path.map((id, i) => `${i ? "L" : "M"}${pos[id].x},${pos[id].y}`).join(" ");

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="mx-auto w-full max-w-5xl" role="img" aria-label={`Architecture: ${flow.label}`}>
        {edgesOf(diagram).map(([a, b]) => (
          <line key={a + b} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} stroke="var(--node-line)" strokeWidth={1.5} />
        ))}
        <path d={path} fill="none" stroke="#7c3aed" strokeWidth={2} />
        {!reduced &&
          [0, 1, 2].map((i) => (
            <circle key={`${flow.id}-${i}`} r={5} fill="#2563eb" opacity={0}>
              <animateMotion dur="3s" begin={`${i}s`} repeatCount="indefinite" path={path} />
              <set attributeName="opacity" to="1" begin={`${i}s`} />
            </circle>
          ))}
        {diagram.nodes.map((n) => {
          const on = flow.path.includes(n.id);
          return (
            <g key={n.id} transform={`translate(${pos[n.id].x - 70},${pos[n.id].y - 24})`}>
              <title>{n.info}</title>
              <rect x={5} y={6} width={140} height={48} rx={12} fill={on ? "#6d28d9" : "var(--node-line)"} />
              <rect width={140} height={48} rx={12} fill={on ? "var(--node-on)" : "var(--node)"} stroke={on ? "#8b5cf6" : "var(--node-line)"} />
              <text x={70} y={29} textAnchor="middle" fontSize={14} fill={on ? "var(--node-text-on)" : "var(--node-text)"}>
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function FlowDiagram({ diagram }: { diagram: Diagram }) {
  const [flow, setFlow] = useState(diagram.flows[0]);
  return (
    <div className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-white/5 shadow-lg shadow-violet-500/10 p-5">
      <FlowPicker flows={diagram.flows} active={flow} onPick={setFlow} />
      <DiagramSvg diagram={diagram} flow={flow} />
      <ul className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-slate-400 sm:grid-cols-2">
        {diagram.nodes.map((n) => (
          <li key={n.id}>
            <span className="font-medium text-slate-700 dark:text-slate-300">{n.label}:</span> {n.info}
          </li>
        ))}
      </ul>
    </div>
  );
}
