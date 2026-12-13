import { achievements, education, experience } from "@/data/site";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./Motion";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
      <SectionHeading eyebrow="Background" title="Experience & credentials" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-white/5 shadow-lg shadow-violet-500/10 p-7 lg:col-span-2">
          <p className="text-sm text-violet-700 dark:text-violet-300">{experience.period}</p>
          <h3 className="mt-1 text-xl font-semibold">
            {experience.role} · {experience.company}
          </h3>
          <ul className="mt-5 space-y-3 text-slate-700 dark:text-slate-300">
            {experience.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="text-violet-700 dark:text-violet-300">→</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-white/5 shadow-lg shadow-violet-500/10 p-6">
            <h3 className="font-semibold">Education</h3>
            <ul className="mt-4 space-y-4 text-sm">
              {education.map((e) => (
                <li key={e.school}>
                  <p className="font-medium">{e.school}</p>
                  <p className="text-slate-600 dark:text-slate-400">
                    {e.degree} · {e.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-white/5 shadow-lg shadow-violet-500/10 p-6">
            <h3 className="font-semibold">Achievements</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
              {achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      </Reveal>
    </section>
  );
}
