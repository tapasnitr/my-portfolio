import "./globals.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tapas Manna | Full-Stack TypeScript Developer for SaaS & EdTech",
  description:
    "Freelance full-stack developer (Next.js, Node.js, MongoDB/PostgreSQL, AI/RAG). Built an online exam engine for JEE aspirants. Available for remote projects.",
  openGraph: {
    title: "Tapas Manna | Full-Stack Developer",
    description: "I build and scale SaaS, EdTech and e-commerce platforms.",
    type: "website",
  },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
