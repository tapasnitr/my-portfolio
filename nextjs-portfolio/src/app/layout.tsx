import "./globals.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tapas Manna | Full-Stack TypeScript Developer for SaaS & EdTech",
  description:
    "Freelance full-stack developer (Next.js, Node.js, MongoDB/PostgreSQL, AI/RAG). Built an exam engine for 5,000+ concurrent users. Available for remote projects.",
  openGraph: {
    title: "Tapas Manna | Full-Stack Developer",
    description: "I build and scale SaaS, EdTech and e-commerce platforms.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
