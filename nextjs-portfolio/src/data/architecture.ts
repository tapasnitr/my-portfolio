// One diagram format drives both the 3D hero and the 2D diagrams.
// col runs left to right, row top to bottom. Connections come from the flow paths.

export type ArchNode = { id: string; label: string; info: string; col: number; row: number };
export type Flow = { id: string; label: string; path: string[]; steps: string[] };
export type Diagram = { nodes: ArchNode[]; flows: Flow[] };

export function edgesOf({ flows }: Diagram): [string, string][] {
  const seen = new Map<string, [string, string]>();
  for (const f of flows) {
    for (let i = 1; i < f.path.length; i++) {
      const pair: [string, string] = [f.path[i - 1], f.path[i]];
      seen.set([...pair].sort().join("|"), pair);
    }
  }
  return [...seen.values()];
}

export const heroDiagram: Diagram = {
  nodes: [
    { id: "client", label: "Web / Mobile", info: "Next.js, React and Flutter front ends.", col: 0, row: 1 },
    { id: "gateway", label: "Gateway", info: "Nginx in Docly; Redis rate limiting in the multi-tenant SaaS.", col: 1, row: 1 },
    { id: "api", label: "API", info: "Node.js with Express or Fastify. 40+ REST APIs in the multi-tenant SaaS.", col: 2, row: 1 },
    { id: "cache", label: "Redis", info: "Caching, rate limiting and queue storage.", col: 3, row: 0 },
    { id: "db", label: "Database", info: "PostgreSQL with Prisma, or MongoDB.", col: 3, row: 1 },
    { id: "pay", label: "Razorpay", info: "Signature verification and webhooks in Brhad Mrdanga.", col: 2, row: 2 },
    { id: "vector", label: "Vector DB", info: "Embeddings for RAG answers with source citations.", col: 3, row: 2 },
    { id: "llm", label: "LLM", info: "Streams answers built from the retrieved passages.", col: 4, row: 2 },
  ],
  flows: [
    {
      id: "order",
      label: "Place an order",
      path: ["client", "gateway", "api", "pay", "api", "db"],
      steps: ["Customer checks out", "API creates the payment order", "Razorpay confirms by signed webhook", "Order is saved as paid"],
    },
    {
      id: "exam",
      label: "Submit an exam",
      path: ["client", "gateway", "api", "cache", "api", "db"],
      steps: ["Student submits answers", "API validates the session", "Answers are evaluated automatically", "Result is stored for analytics"],
    },
    {
      id: "ai",
      label: "Ask the AI",
      path: ["client", "gateway", "api", "vector", "llm"],
      steps: ["User asks a question", "The question is embedded", "Closest passages are retrieved", "The LLM streams a cited answer"],
    },
  ],
};
