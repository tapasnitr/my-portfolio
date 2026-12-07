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
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#07070c]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="font-semibold tracking-tight">
          {profile.name}
        </a>
        <div className="hidden gap-7 text-sm text-slate-400 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-white">
              {label}
            </a>
          ))}
        </div>
        <a
          href="/#contact"
          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-slate-200"
        >
          Hire me
        </a>
      </div>
    </nav>
  );
}
