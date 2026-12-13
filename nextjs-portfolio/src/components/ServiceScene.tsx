"use client";

import type { Diagram } from "@/data/architecture";
import { DiagramSvg } from "./FlowDiagram";

const n = (id: string, label: string, col: number, row: number) => ({ id, label, col, row, info: label });
// the first flow is animated; any further flow only adds connections
const d = (nodes: Diagram["nodes"], ...paths: string[][]): Diagram => ({
  nodes,
  flows: paths.map((path, i) => ({ id: String(i), label: "Request flow", path, steps: [] })),
});

// A typical design for each service, in the same order as `services`.
const diagrams: Diagram[] = [
  d(
    [n("ui", "Next.js UI", 0, 0), n("api", "API + RBAC", 1, 0), n("db", "PostgreSQL", 2, 0), n("pay", "Payments", 1, 1)],
    ["ui", "api", "pay", "api", "db"],
  ),
  d(
    [n("ui", "Chat UI", 0, 0), n("api", "RAG API", 1, 0), n("vec", "Vector DB", 2, 0), n("llm", "LLM", 1, 1), n("back", "Fallback LLM", 2, 1)],
    ["ui", "api", "vec", "api", "llm"],
    ["llm", "back"],
  ),
  d(
    [n("client", "Client", 0, 0), n("limit", "Rate limiter", 1, 0), n("api", "API", 2, 0), n("cache", "Redis cache", 2, 1), n("queue", "BullMQ queue", 1, 1), n("work", "Workers", 0, 1)],
    ["client", "limit", "api", "queue", "work"],
    ["api", "cache"],
  ),
  d(
    [n("repo", "Git repo", 0, 0), n("review", "Code review", 1, 0), n("ci", "CI tests", 2, 0), n("docker", "Docker build", 2, 1), n("prod", "Production", 1, 1), n("fb", "Feedback", 0, 1)],
    ["repo", "review", "ci", "docker", "prod", "fb", "repo"],
  ),
];

export default function ServiceScene({ index }: { index: number }) {
  const diagram = diagrams[index % diagrams.length];
  return (
    <div className="blueprint">
      <p className="font-mono text-xs text-violet-700 dark:text-violet-300">Typical architecture</p>
      <DiagramSvg diagram={diagram} flow={diagram.flows[0]} />
    </div>
  );
}
