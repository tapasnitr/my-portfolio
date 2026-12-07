import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { projects, type Project } from "@/data/site";
import SectionHeading from "./SectionHeading";
import { Reveal, Tilt } from "./Motion";

function Stack({ items }: { items: string[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="rounded-md bg-white/5 px-2 py-1 text-xs text-slate-300">
          {t}
        </span>
      ))}
    </div>
  );
}

function CodeLink({ href }: { href?: string }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-cyan-400 hover:underline"
    >
      View code <FiArrowUpRight />
    </a>
  );
}

function CaseStudy({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <article className="grid items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:grid-cols-2 md:p-8">
      <div className={flip ? "md:order-2" : ""}>
        <p className="text-sm font-medium text-cyan-400">{p.tag}</p>
        <h3 className="mt-2 text-2xl font-bold">{p.title}</h3>
        <p className="mt-3 text-slate-400">
          <span className="font-medium text-slate-200">Problem: </span>
          {p.problem}
        </p>
        <ul className="mt-4 space-y-2 text-sm text-slate-300">
          {p.built.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="text-cyan-400">→</span>
              {b}
            </li>
          ))}
        </ul>
        {p.result && (
          <p className="mt-5 inline-block rounded-full bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300">
            Result: {p.result}
          </p>
        )}
        <Stack items={p.stack} />
        <div className="flex flex-wrap items-center gap-5">
          {p.slug && (
            <Link href={`/work/${p.slug}`} className="mt-5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-slate-200">
              Read case study →
            </Link>
          )}
          <CodeLink href={p.github} />
        </div>
      </div>

      <Tilt className={flip ? "md:order-1" : ""}>
        {p.image ? (
          <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl">
            <Image src={p.image} alt={`${p.title} screenshot`} width={1440} height={655} className="h-auto w-full" />
          </div>
        ) : (
          <div className="flex aspect-[16/10] flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 p-6">
            <span className="text-xs uppercase tracking-widest text-slate-400">Built with</span>
            <div className="flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <span key={t} className="rounded-lg border border-white/15 bg-black/30 px-3 py-1.5 text-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </Tilt>
    </article>
  );
}

export default function Work() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Selected work"
        title="Products I've built and shipped"
        text="Each one started with a business problem. Here's what I built and what it does."
      />
      <div className="space-y-8">
        {featured.map((p, i) => (
          <Reveal key={p.title}>
            <CaseStudy p={p} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>

      <h3 className="mb-6 mt-16 text-xl font-semibold">More projects</h3>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {more.map((p) => (
          <article key={p.title} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            {p.image && (
              <Image
                src={p.image}
                alt={`${p.title} screenshot`}
                width={1440}
                height={900}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            )}
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-medium text-cyan-400">{p.tag}</p>
              <h4 className="mt-1 text-lg font-semibold">{p.title}</h4>
              <p className="mt-2 flex-1 text-sm text-slate-400">{p.summary}</p>
              <Stack items={p.stack} />
              <CodeLink href={p.github} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
