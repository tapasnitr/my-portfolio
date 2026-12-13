import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-900/10 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-slate-500 dark:text-slate-400 md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. {profile.role}.
        </p>
        <p>{profile.location}</p>
      </div>
    </footer>
  );
}
