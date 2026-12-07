// Extra content for the /work/[slug] pages, keyed by project slug.
// DRAFT: the diagrams are inferred from the project descriptions in site.ts.
// Check every box and step, then set `verified: true` to remove the draft note
// (the note only shows in `npm run dev`).
import type { Diagram } from "./architecture";

export type CaseStudy = {
  verified: boolean;
  myRole?: string;
  demo?: string;
  gallery: { src: string; caption: string }[];
  features: { who: string; items: string[] }[];
  challenges: { problem: string; solution: string }[];
  diagram: Diagram;
};

const n = (id: string, label: string, col: number, row: number, info: string) => ({ id, label, col, row, info });

export const caseStudies: Record<string, CaseStudy> = {
  "brhad-mrdanga": {
    verified: false,
    gallery: [{ src: "/projects/brhad-home.png", caption: "Storefront home" }],
    features: [
      { who: "Customers", items: ["Browse and search books", "Cart and online payment", "Wishlist", "Order tracking"] },
      { who: "Admins", items: ["Analytics dashboard", "Courier assignment", "Shipment tracking"] },
    ],
    challenges: [
      {
        problem: "Payment status must stay correct even if the customer drops off after paying.",
        solution: "Razorpay signature verification plus webhooks, so the server does not depend on the browser returning.",
      },
    ],
    diagram: {
      nodes: [
        n("web", "Next.js store", 0, 0, "Customer storefront and admin screens."),
        n("api", "Express API", 1, 0, "Clean Architecture: 7 modules, 45+ use cases."),
        n("db", "PostgreSQL", 2, 0, "Accessed through Prisma."),
        n("pay", "Razorpay", 1, 1, "Payments and webhooks."),
        n("ship", "Courier", 2, 1, "Assignment and shipment tracking."),
      ],
      flows: [
        {
          id: "pay",
          label: "Checkout",
          path: ["web", "api", "pay", "api", "db"],
          steps: ["Customer checks out", "API creates a Razorpay order", "Webhook arrives and its signature is verified", "Order is marked paid"],
        },
        {
          id: "ship",
          label: "Shipping",
          path: ["web", "api", "ship", "api", "db"],
          steps: ["Admin assigns a courier", "Shipment is created", "Tracking updates are recorded"],
        },
      ],
    },
  },
  exaampoint: {
    verified: false,
    gallery: [],
    features: [
      { who: "Students", items: ["Timed mock tests", "Automatic evaluation", "Performance analytics", "AI doubt solver"] },
      { who: "Platform", items: ["Role-based access", "Razorpay payments"] },
    ],
    challenges: [],
    diagram: {
      nodes: [
        n("web", "React app", 0, 0, "Exam screen and analytics."),
        n("api", "Node.js API", 1, 0, "Submission and auto-evaluation."),
        n("redis", "Redis", 2, 0, "Fast in-memory layer."),
        n("db", "MongoDB", 3, 0, "Tests, answers and results."),
        n("rag", "RAG service", 2, 1, "Retrieves from embedded study material."),
      ],
      flows: [
        {
          id: "submit",
          label: "Submit a test",
          path: ["web", "api", "redis", "db"],
          steps: ["Student submits", "API evaluates the answers", "Result is stored"],
        },
        {
          id: "doubt",
          label: "Ask a doubt",
          path: ["web", "api", "rag"],
          steps: ["Student asks a question", "Relevant study material is retrieved", "An answer is returned"],
        },
      ],
    },
  },
  "remuna-voice": {
    verified: false,
    gallery: [],
    features: [
      { who: "Members", items: ["Seva roster", "Morning program", "Sadhana cards and weekly reports", "Reminder notifications"] },
      { who: "Admins and mentors", items: ["Kitchen menu and recipes", "Preaching and mentee tracking", "Mentor remarks"] },
    ],
    challenges: [
      {
        problem: "Web and mobile had to stay consistent with each other.",
        solution: "One Firebase project and Firestore schema for both, with feature parity tracked explicitly.",
      },
    ],
    diagram: {
      nodes: [
        n("web", "Next.js web", 0, 0, "Admin and member areas."),
        n("app", "Flutter app", 0, 1, "Android and iOS, Riverpod and go_router."),
        n("auth", "Firebase Auth", 1, 0, "Sign-in for both clients."),
        n("db", "Firestore", 2, 0, "Shared schema."),
        n("worker", "Push worker", 2, 1, "Cloudflare Worker for notifications."),
      ],
      flows: [
        { id: "web", label: "Web update", path: ["web", "auth", "db"], steps: ["User signs in", "Changes are saved to Firestore"] },
        {
          id: "push",
          label: "Notification",
          path: ["db", "worker", "app"],
          steps: ["An event is recorded", "The worker prepares the message", "The phone is notified"],
        },
      ],
    },
  },
  "ai-saas": {
    verified: false,
    gallery: [],
    features: [
      { who: "Organisations", items: ["Isolated workspaces", "4-tier role-based access", "12 product modules"] },
      { who: "AI assistant", items: ["Answers from your documents", "Streaming responses", "Source citations"] },
    ],
    challenges: [
      { problem: "Background jobs can fail.", solution: "5 BullMQ queues with retries and a dead-letter queue." },
      { problem: "One organisation must never see another's data.", solution: "Org-level data isolation across the APIs." },
    ],
    diagram: {
      nodes: [
        n("web", "Next.js", 0, 0, "Workspace UI."),
        n("api", "Express API", 1, 0, "40+ REST APIs, rate limited."),
        n("db", "MongoDB", 2, 0, "Org-isolated data."),
        n("queue", "BullMQ + Redis", 2, 1, "Retries and dead-letter queue."),
        n("vector", "Vector DB", 3, 1, "Document embeddings."),
        n("llm", "LLM", 1, 1, "Streams cited answers."),
      ],
      flows: [
        {
          id: "ingest",
          label: "Upload a document",
          path: ["web", "api", "queue", "vector"],
          steps: ["User uploads", "A job is queued", "A worker embeds and indexes it"],
        },
        {
          id: "ask",
          label: "Ask a question",
          path: ["web", "api", "vector", "api", "llm"],
          steps: ["User asks", "Passages are retrieved for that organisation", "The LLM streams an answer with citations"],
        },
      ],
    },
  },
};
