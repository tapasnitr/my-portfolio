import Link from "next/link";
import { FiCpu, FiLayers, FiRefreshCw, FiTrendingUp } from "react-icons/fi";
import { projects, services } from "@/data/site";
import IdeaToLive from "./IdeaToLive";
import { Reveal, Tilt } from "./Motion";
import SectionHeading from "./SectionHeading";
import ServiceScene from "./ServiceScene";

// one colour and icon per card, in the same order as `services`
const looks = [
  { color: "#6366f1", Icon: FiLayers },
  { color: "#0ea5e9", Icon: FiCpu },
  { color: "#14b8a6", Icon: FiTrendingUp },
  { color: "#f59e0b", Icon: FiRefreshCw },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <SectionHeading
          eyebrow="What I do"
          title="Ways I can help your product"
          text="Clear scope, fixed milestones and code you own. Pick a starting point or tell me what you need."
        />
        <IdeaToLive />
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, index) => {
            const { color, Icon } = looks[index % looks.length];
            return (
              <Tilt key={s.title} className="h-full">
                <article
                  className="svc-card flex h-full flex-col overflow-hidden rounded-3xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-white/5 shadow-lg transition-shadow hover:shadow-2xl"
                  style={{ borderTop: `4px solid ${color}` }}
                >
                  <ServiceScene index={index} />
                  <div className="relative flex flex-1 flex-col p-5 pt-8">
                    <span className="absolute -top-5 left-5 grid h-10 w-10 place-items-center rounded-xl text-lg text-white shadow-lg" style={{ background: color }}>
                      <Icon />
                    </span>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{s.text}</p>
                    <ul className="mt-3 flex flex-wrap gap-2 text-xs">
                      {s.points.map((p) => (
                        <li key={p} className="rounded-full border px-3 py-1" style={{ borderColor: `${color}66`, background: `${color}1a` }}>
                          ✓ {p}
                        </li>
                      ))}
                    </ul>
                    {s.proof.length > 0 && (
                      <p className="mt-auto pt-4 text-sm text-slate-600 dark:text-slate-400">
                        See it in:{" "}
                        {s.proof.map((slug, i) => (
                          <span key={slug}>
                            {i > 0 && " · "}
                            <Link href={`/work/${slug}`} className="font-medium text-violet-700 dark:text-violet-300 hover:underline">
                              {projects.find((p) => p.slug === slug)?.title.split(":")[0]}
                            </Link>
                          </span>
                        ))}
                      </p>
                    )}
                  </div>
                </article>
              </Tilt>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
