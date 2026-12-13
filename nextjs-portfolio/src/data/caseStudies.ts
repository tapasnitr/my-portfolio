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
  diagram?: Diagram; // left out for company work
};

const n = (id: string, label: string, col: number, row: number, info: string) => ({ id, label, col, row, info });

export const caseStudies: Record<string, CaseStudy> = {
  "brhad-mrdanga": {
    verified: false,
    gallery: [
      { src: "/projects/brhad-home.png", caption: "Storefront home" },
      { src: "/projects/brhad-books.jpg", caption: "Catalogue with language and price filters" },
      { src: "/projects/brhad-track.jpg", caption: "Order tracking by order number and phone" },
      { src: "/projects/brhad-mobile.jpg", caption: "The same store on a phone" },
    ],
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
    myRole: "Full Stack Developer at ADS Web Solution. This is a company product, so only public website pages are shown.",
    gallery: [
      { src: "/projects/exaampoint-home.jpg", caption: "Public website: home" },
      { src: "/projects/exaampoint-exams.jpg", caption: "Public website: exams offered" },
      { src: "/projects/exaampoint-analysis.jpg", caption: "Public website: post-test analysis" },
      { src: "/projects/exaampoint-mobile.jpg", caption: "Public website on a phone" },
    ],
    features: [
      { who: "Students", items: ["Timed mock tests", "Automatic evaluation", "Performance analytics", "AI doubt solver"] },
      { who: "Platform", items: ["Role-based access", "Razorpay payments"] },
    ],
    challenges: [],
  },
  docly: {
    verified: true,
    gallery: [
      { src: "/projects/docly-tasks.jpg", caption: "Task board for a project" },
      { src: "/projects/docly-dashboard.jpg", caption: "Workspace dashboard" },
      { src: "/projects/docly-documents.jpg", caption: "Documents processed in the background" },
      { src: "/projects/docly-landing.jpg", caption: "Public landing page (its preview panel shows sample figures)" },
      { src: "/projects/docly-mobile.jpg", caption: "Dashboard on a phone" },
    ],
    features: [
      { who: "Teams", items: ["Workspaces and members", "Projects with a task board", "Document upload and search"] },
      { who: "Platform", items: ["Background document processing", "Questions answered from your documents", "Role-based access"] },
    ],
    challenges: [],
  },
  "remuna-voice": {
    verified: false,
    gallery: [
      { src: "/projects/remuna-web-sadhana.jpg", caption: "Web: weekly sadhana report (names blurred)" },
      { src: "/projects/remuna-web-progress.jpg", caption: "Web: one member's weekly progress" },
      { src: "/projects/remuna-web-users.jpg", caption: "Web admin: members (names and emails blurred)" },
      { src: "/projects/remuna-app-home.jpg", caption: "App: services" },
      { src: "/projects/remuna-app-admin.jpg", caption: "App: admin panel" },
      { src: "/projects/remuna-app-report.jpg", caption: "App: weekly report (names blurred)" },
      { src: "/projects/remuna-app-todo.jpg", caption: "App: daily tasks" },
      { src: "/projects/remuna-app-notifications.jpg", caption: "App: reminder history" },
      { src: "/projects/remuna-app-alarm.jpg", caption: "App: reading alarm (meeting link hidden)" },
    ],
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
};
