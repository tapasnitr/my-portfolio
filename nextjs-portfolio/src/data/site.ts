export const profile = {
  name: "Tapas Manna",
  role: "Full-Stack TypeScript Developer",
  headline: "I build and scale SaaS, EdTech & e-commerce platforms",
  sub: "Next.js · Node.js · MongoDB/PostgreSQL · AI (RAG). 3.5+ years shipping production systems, including an exam engine serving 5,000+ concurrent users. M.Tech CSE, NIT Rourkela.",
  location: "Kolkata, India · Remote",
  email: "tapasmannanitr@gmail.com",
  phone: "+91 9064814734",
  whatsapp: "https://wa.me/919064814734",
  github: "https://github.com/krishnastapas",
  linkedin: "https://linkedin.com/in/tapasmanna",
  resume: "/Tapas_Manna_Resume.pdf",
};

export const stats = [
  { value: "3.5+", label: "Years shipping production apps" },
  { value: "5,000+", label: "Concurrent users on my exam engine" },
  { value: "40+", label: "REST APIs in a multi-tenant SaaS" },
  { value: "NIT", label: "M.Tech CSE, GATE qualified" },
];

export const services = [
  {
    title: "MVP & SaaS Development",
    text: "From idea to a launched product: auth, multi-tenancy, payments, dashboards and a clean architecture you can keep building on.",
    points: ["Next.js + TypeScript", "Role-based access", "Razorpay / Stripe-style payments"],
  },
  {
    title: "AI Features (RAG & LLM)",
    text: "Chat over your own documents with citations, embeddings and vector search, wired into your existing product.",
    points: ["Doc Q&A with sources", "Streaming responses", "Vector DB + fallback LLM"],
  },
  {
    title: "Scale, Fix & Optimise",
    text: "Slow APIs, flaky production bugs, queries that fall over under load. I find the cause and fix it without breaking what works.",
    points: ["Query & API tuning", "Queues (BullMQ) & caching", "Redis rate limiting"],
  },
  {
    title: "Ongoing Dev Partner",
    text: "A dependable remote developer for startups: features, refactors, code reviews and production readiness on a monthly basis.",
    points: ["Weekly updates", "Docker + CI/CD", "Clear, documented code"],
  },
];

export type Project = {
  title: string;
  slug?: string; // set => has a /work/[slug] page
  tag: string;
  summary: string;
  problem: string;
  built: string[];
  result?: string;
  stack: string[];
  image?: string;
  github?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Brhad Mrdanga: E-Commerce Platform",
    slug: "brhad-mrdanga",
    tag: "E-Commerce · Full-Stack",
    summary: "A production book store with the full order lifecycle, from cart to delivery.",
    problem: "A publisher needed to sell books online across India, with reliable payments and shipment tracking.",
    built: [
      "Clean Architecture across 7 modules and 45+ use cases",
      "Razorpay with signature verification and webhooks, so payment status stays correct even if the customer drops off",
      "Courier assignment, shipment tracking and an admin analytics dashboard",
      "JWT refresh-token rotation and role-based access for 3 user roles",
    ],
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "Razorpay"],
    image: "/projects/brhad-home.png",
    github: "https://github.com/krishnastapas/brhadmrdanga",
    featured: true,
  },
  {
    title: "Exaampoint: JEE EdTech Platform",
    slug: "exaampoint",
    tag: "EdTech · Scale",
    summary: "Online exam engine and analytics for JEE aspirants.",
    problem: "Thousands of students needed to sit timed mock tests at once without lag or lost answers.",
    built: [
      "Exam engine for 5,000+ concurrent students with real-time submission and auto-evaluation",
      "Performance analytics for 500+ active students",
      "RAG-based AI doubt solver over embedded study material",
      "JWT RBAC and Razorpay integration",
    ],
    result: "5,000+ concurrent students",
    stack: ["React", "Node.js", "TypeScript", "MongoDB", "Redis", "RAG"],
    featured: true,
  },
  {
    title: "Remuna VOICE: Web + Mobile App",
    slug: "remuna-voice",
    tag: "Web + Flutter · Firebase",
    summary: "Community management platform with a Next.js web app and a native Flutter app on one Firebase backend.",
    problem: "A devotee community ran seva, kitchen, sadhana tracking and preaching follow-up across spreadsheets and chat groups.",
    built: [
      "Next.js web app and native Flutter (Android/iOS) app sharing one Firebase project and Firestore schema",
      "Role-based admin and member areas: seva roster, morning program, kitchen menu and recipes, preaching and mentee tracking",
      "Custom sadhana cards with weekly reports and mentor remarks, plus scheduled reminder notifications on mobile",
      "Feature-parity tracking between web and mobile, Riverpod + go_router architecture, push-notification worker",
    ],
    stack: ["Next.js", "Flutter", "Riverpod", "Firebase Auth", "Firestore", "Cloudflare Worker"],
    github: "https://github.com/krishnastapas/RemunaVOICE",
    featured: true,
  },
  {
    title: "AI-Powered Multi-Tenant SaaS",
    slug: "ai-saas",
    tag: "SaaS · AI",
    summary: "B2B SaaS with 12 modules and an AI assistant that cites its sources.",
    problem: "Organisations needed isolated workspaces and an assistant that answers from their own documents.",
    built: [
      "Multi-tenant architecture with 40+ REST APIs and org-level data isolation",
      "RAG assistant with vector search, streaming and source citations",
      "5 BullMQ queues with retries and a dead-letter queue",
      "Refresh-token rotation, 4-tier RBAC, Redis rate limiting, Docker and CI/CD",
    ],
    stack: ["Next.js", "Express", "MongoDB", "Redis", "BullMQ", "Vector DB", "Docker"],
    featured: true,
  },
  {
    title: "Docly: AI Document SaaS",
    tag: "SaaS · Monorepo",
    summary: "Document processing and AI Q&A platform built as a production-style monorepo.",
    problem: "Teams needed to upload documents and ask questions over them with background processing.",
    built: ["Next.js web, Fastify API and BullMQ worker in a Turborepo", "Prisma, Redis, Zod-validated config, Docker and Nginx"],
    stack: ["Next.js", "Fastify", "BullMQ", "Prisma", "Redis", "Docker"],
    github: "https://github.com/tapasnitr/docly",
  },
  {
    title: "JobPilot: Freelance & Job Workspace",
    tag: "AI · Automation",
    summary: "Personal workspace that scores job leads, drafts proposals and tracks applications, always behind human approval.",
    problem: "Finding and applying for remote work was scattered across many sites.",
    built: ["Transparent job scoring against a profile", "Approval queue, policy engine and kill switch", "Local desktop worker for research tasks"],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Playwright"],
    github: "https://github.com/tapasnitr/personal-ai-agent",
  },
  {
    title: "InterVue: Remote Interview Platform",
    tag: "Real-time · Video",
    summary: "Video interviews with a live coding editor, scheduling and recordings.",
    problem: "Interviewers needed one place for video, a shared problem and code, and scheduling.",
    built: ["Video calls with screen share and recording", "Live code editor with problems", "Interview scheduling"],
    stack: ["Next.js", "TypeScript", "Stream Video", "Convex", "Clerk"],
    image: "/projects/intervue.jpg",
    github: "https://github.com/tapasnitr/InterVue",
  },
  {
    title: "Hostel Management System",
    tag: "Admin dashboard",
    summary: "Student, hall, mess and room-allotment management for an institute.",
    problem: "Hall staff were managing students and allotments by hand.",
    built: ["Student, hall and mess management", "Hall allotment workflow", "Searchable admin tables"],
    stack: ["React", "Express", "MongoDB"],
    image: "/projects/hms.png",
    github: "https://github.com/tapasnitr/IIT-students-hall-management-system",
  },
  {
    title: "Bhakti Bites",
    tag: "Storefront",
    summary: "Brand storefront for an atta-gur cookie startup.",
    problem: "A small food brand needed a fast, good-looking online shop.",
    built: ["Responsive storefront", "Product pages and promos", "Firebase hosting"],
    stack: ["Next.js", "Tailwind", "Firebase"],
    image: "/projects/bhakti.png",
    github: "https://github.com/tapasnitr/bhakti-bites",
  },
  {
    title: "Task & Seva Management",
    tag: "Internal tool",
    summary: "Role-based task allocation used by 50+ members.",
    problem: "Coordinating tasks across a volunteer team took constant manual follow-up.",
    built: ["Automated assignment and progress tracking", "Dashboards and notifications"],
    stack: ["Flutter", "Firebase"],
  },
  {
    title: "Hybrid Fuzzy Time-Series Forecasting",
    tag: "Research",
    summary: "LSTM + fuzzy decomposition forecasting, with a published COVID-19 detection paper alongside.",
    problem: "Classical fuzzy time-series methods lose accuracy on noisy data.",
    built: ["Hybrid LSTM + fuzzy decomposition model", "Conference paper on deep-learning COVID-19 detection (Dec 2024)"],
    stack: ["Python", "TensorFlow", "LSTM"],
    github: "https://github.com/tapasnitr/Hybrid-Decomposition-FTSF",
  },
];

export const skillGroups = [
  { name: "Languages", items: ["TypeScript", "JavaScript", "Python", "C++", "SQL"] },
  { name: "Frontend", items: ["React", "Next.js", "React Native", "Tailwind CSS"] },
  { name: "Backend", items: ["Node.js", "Express", "REST APIs", "WebSockets", "BullMQ", "JWT / RBAC"] },
  { name: "Data", items: ["MongoDB", "PostgreSQL", "Prisma", "Redis", "Vector DBs"] },
  { name: "AI / LLM", items: ["RAG", "Embeddings", "Prompt engineering", "OpenAI"] },
  { name: "DevOps", items: ["Docker", "GitHub Actions", "Linux", "Git"] },
];

export const process = [
  { step: "01", title: "Discover", text: "A short call or chat to pin down scope, timeline and budget. You get a written estimate." },
  { step: "02", title: "Build", text: "Small milestones, a working demo each week, and code in your repo from day one." },
  { step: "03", title: "Launch", text: "Deploy with Docker and CI/CD, hand over documentation, and fix what breaks." },
  { step: "04", title: "Support", text: "Optional monthly support so the product keeps improving after launch." },
];

export const faqs = [
  { q: "How quickly can you start?", a: "Usually within a week. Tell me your scope and deadline and I'll confirm availability straight away." },
  { q: "How do you work with clients in other time zones?", a: "I've worked remotely for 3.5+ years. I overlap with your working hours as needed and send regular written updates." },
  { q: "Fixed price or hourly?", a: "Either. Well-defined projects work best fixed-price; ongoing work suits a monthly or hourly arrangement." },
  { q: "Do I own the code?", a: "Yes. Everything lives in your repository and you own it on payment." },
];

export const experience = {
  company: "ADS Web Solution",
  role: "Full Stack Developer",
  period: "Feb 2023 – Present · Remote",
  points: [
    "Led development of Exaampoint, a JEE EdTech platform, scaling it to 500+ active students",
    "Engineered an online exam engine for 5,000+ concurrent students with auto-evaluation",
    "Built a RAG-based AI doubt solver over embedded study material",
    "Shipped production MERN apps in TypeScript with clean architecture, JWT RBAC and Razorpay",
  ],
};

export const education = [
  { school: "NIT Rourkela", degree: "M.Tech, Computer Science", detail: "CGPA 8.67 · 2023–2025" },
  { school: "Ideal Institute of Engineering", degree: "B.Tech, Computer Science", detail: "CGPA 9.36 · 2019–2023" },
];

export const achievements = [
  "GATE 2023: All India Rank 2425 of 75,680",
  "Published: “Enhancing COVID-19 Detection Using Deep Learning Techniques” (Dec 2024)",
  "NPTEL DSA using Python: Gold (90%)",
];
