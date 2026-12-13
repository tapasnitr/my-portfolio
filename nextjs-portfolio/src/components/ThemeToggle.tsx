"use client";

import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="grid h-9 w-9 place-items-center rounded-full border border-slate-900/10 dark:border-white/10 hover:bg-slate-900/5 dark:hover:bg-white/10"
    >
      <FiMoon className="dark:hidden" />
      <FiSun className="hidden dark:block" />
    </button>
  );
}
