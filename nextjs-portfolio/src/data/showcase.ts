// Content for the 3D project stages on the home page, keyed by project slug.
// `screen` picks an illustration; add `image` to a feature to show a real screenshot instead.
export type ScreenKind = "store" | "payment" | "tracking" | "chart" | "exam" | "chat" | "list";
export type Feature = { name: string; text: string; screen: ScreenKind; image?: string; phone?: string };

export const filters = ["All", "E-commerce", "EdTech", "SaaS & AI", "Mobile"];

export const showcase: Record<string, { color: string; category: string; headline: string; chips: string[]; phoneImage?: string; features: Feature[] }> = {
  "brhad-mrdanga": {
    color: "#d97706",
    category: "E-commerce",
    headline: "From cart to doorstep, with payments you can trust",
    chips: ["Razorpay webhooks", "3 user roles"],
    phoneImage: "/projects/brhad-mobile.jpg",
    features: [
      { name: "Storefront", text: "Customers browse and search books.", screen: "store", image: "/projects/brhad-home.png" },
      { name: "Catalogue", text: "Filter by language and price.", screen: "store", image: "/projects/brhad-books.jpg" },
      { name: "Payments", text: "Payment status stays correct even if the customer drops off.", screen: "payment" },
      { name: "Order tracking", text: "Customers find an order by number and phone.", screen: "tracking", image: "/projects/brhad-track.jpg" },
      { name: "Admin analytics", text: "A dashboard for the publisher.", screen: "chart" },
    ],
  },
  exaampoint: {
    color: "#2563eb",
    category: "EdTech",
    headline: "Mock tests that show where every mark is lost",
    phoneImage: "/projects/exaampoint-mobile.jpg",
    chips: ["Auto-evaluation", "AI doubt solver"],
    features: [
      { name: "Website", text: "The public home page of the platform.", screen: "list", image: "/projects/exaampoint-home.jpg" },
      { name: "Exams", text: "Separate tracks for each entrance exam.", screen: "list", image: "/projects/exaampoint-exams.jpg" },
      { name: "Mock test", text: "Timed exams with real-time submission.", screen: "exam" },
      { name: "Analytics", text: "Performance analytics for students.", screen: "chart", image: "/projects/exaampoint-analysis.jpg" },
      { name: "AI doubts", text: "Answers drawn from the study material.", screen: "chat" },
      { name: "Payments", text: "Razorpay integration.", screen: "payment" },
    ],
  },
  "remuna-voice": {
    color: "#0d9488",
    category: "Mobile",
    headline: "One community app, on web and phone",
    chips: ["Flutter + Next.js", "Push reminders"],
    phoneImage: "/projects/remuna-app-home.jpg",
    features: [
      { name: "Sadhana reports", text: "Weekly progress for every batch, field by field.", screen: "chart", image: "/projects/remuna-web-sadhana.jpg", phone: "/projects/remuna-app-report.jpg" },
      { name: "My progress", text: "Each member sees their own weeks and daily tasks.", screen: "chart", image: "/projects/remuna-web-progress.jpg", phone: "/projects/remuna-app-todo.jpg" },
      { name: "Admin", text: "Manage members, duties, kitchen and accounts.", screen: "list", image: "/projects/remuna-web-users.jpg", phone: "/projects/remuna-app-admin.jpg" },
      { name: "Reminders", text: "Daily alarms and a notification history.", screen: "list", phone: "/projects/remuna-app-alarm.jpg" },
    ],
  },
  docly: {
    color: "#7c3aed",
    category: "SaaS & AI",
    headline: "Ask your documents, get answers with sources",
    chips: ["Cited answers", "Team workspaces"],
    phoneImage: "/projects/docly-mobile.jpg",
    features: [
      { name: "Dashboard", text: "Projects, members and documents at a glance.", screen: "chart", image: "/projects/docly-dashboard.jpg" },
      { name: "Documents", text: "Files are processed in the background.", screen: "list", image: "/projects/docly-documents.jpg" },
      { name: "Task board", text: "Plan each project's work.", screen: "list", image: "/projects/docly-tasks.jpg" },
      { name: "Cited chat", text: "Streaming answers with source citations.", screen: "chat" },
    ],
  },
};
