import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/site";

const links = [
  ["Services", "/#services"],
  ["Work", "/#work"],
  ["Skills", "/#skills"],
  ["Process", "/#process"],
  ["Contact", "/#contact"],
  ["For recruiters", "/resume"],
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#0e0c22]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="font-semibold tracking-tight">
          {profile.name}
        </a>
        <div className="hidden gap-7 text-sm text-slate-600 dark:text-slate-400 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-slate-900 dark:hover:text-white">
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
        <ThemeToggle />
        <a
          href="/#contact"
          className="btn3d inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-white px-4 py-2 text-sm font-medium text-white dark:text-slate-900 transition hover:bg-slate-700 dark:hover:bg-slate-200"
        >
          Hire me
        </a>
        </div>
      </div>
    </nav>
  );
}
