import { faqs, process } from "@/data/site";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./Motion";

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
      <SectionHeading eyebrow="How I work" title="Simple, transparent process" />
      <div className="grid gap-6 md:grid-cols-4">
        {process.map((s) => (
          <div key={s.step} className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-white/5 shadow-lg shadow-violet-500/10 p-6">
            <span className="font-mono text-sm text-violet-700 dark:text-violet-300">{s.step}</span>
            <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{s.text}</p>
          </div>
        ))}
      </div>

      <h3 className="mb-6 mt-16 text-xl font-semibold">Common questions</h3>
      <div className="divide-y divide-slate-900/10 dark:divide-white/10 rounded-2xl border border-slate-900/10 dark:border-white/10">
        {faqs.map((f) => (
          <details key={f.q} className="p-5">
            <summary className="cursor-pointer font-medium">{f.q}</summary>
            <p className="mt-3 text-slate-600 dark:text-slate-400">{f.a}</p>
          </details>
        ))}
      </div>
      </Reveal>
    </section>
  );
}
