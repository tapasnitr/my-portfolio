import { skillGroups } from "@/data/site";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading eyebrow="Toolbox" title="Tech I use every day" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-semibold">{g.name}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
