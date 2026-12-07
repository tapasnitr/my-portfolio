import { services } from "@/data/site";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./Motion";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
      <SectionHeading
        eyebrow="What I do"
        title="Ways I can help your product"
        text="Clear scope, fixed milestones and code you own. Pick a starting point or tell me what you need."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((s) => (
          <div key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-cyan-400/30">
            <h3 className="text-xl font-semibold">{s.title}</h3>
            <p className="mt-3 text-slate-400">{s.text}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-300">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-cyan-400">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      </Reveal>
    </section>
  );
}
