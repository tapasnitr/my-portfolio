import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FlowDiagram from "@/components/FlowDiagram";
import Gallery from "@/components/Gallery";
import { Reveal } from "@/components/Motion";
import { caseStudies } from "@/data/caseStudies";
import { projects } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.title} | Case study`, description: p.summary } : {};
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="mt-16">
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      {children}
    </Reveal>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  const c = caseStudies[slug];
  if (!p || !c) notFound();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <Link href="/#work" className="text-sm text-cyan-400 hover:underline">
          ← All work
        </Link>
        <p className="mt-8 text-sm font-medium text-cyan-400">{p.tag}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">{p.title}</h1>
        <p className="mt-4 text-lg text-slate-400">{p.summary}</p>
        <p className="mt-4 text-slate-300">
          <span className="font-semibold">Problem: </span>
          {p.problem}
        </p>
        {c.myRole && (
          <p className="mt-2 text-slate-300">
            <span className="font-semibold">My role: </span>
            {c.myRole}
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((t) => (
            <span key={t} className="rounded-md bg-white/5 px-2 py-1 text-xs text-slate-300">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-6 flex gap-5 text-sm font-medium text-cyan-400">
          {c.demo && (
            <a href={c.demo} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Live demo ↗
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
              View code ↗
            </a>
          )}
        </div>

        {c.gallery.length > 0 && (
          <Section title="Screens">
            <Gallery shots={c.gallery} />
          </Section>
        )}

        <Section title="What it does">
          <div className="grid gap-5 sm:grid-cols-2">
            {c.features.map((f) => (
              <div key={f.who} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="font-semibold">{f.who}</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {f.items.map((i) => (
                    <li key={i}>✓ {i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title="System design">
          {!c.verified && process.env.NODE_ENV === "development" && (
            <p className="mb-3 rounded-lg border border-amber-400/40 bg-amber-400/10 p-3 text-sm text-amber-200">
              Draft diagram: check it in src/data/caseStudies.ts, then set verified: true.
            </p>
          )}
          {!c.verified && <p className="mb-3 text-sm text-slate-500">Simplified, illustrative view of the architecture.</p>}
          <FlowDiagram diagram={c.diagram} />
        </Section>

        <Section title="What I built">
          <ul className="space-y-2 text-slate-300">
            {p.built.map((b) => (
              <li key={b}>→ {b}</li>
            ))}
          </ul>
        </Section>

        {c.challenges.length > 0 && (
          <Section title="Hard problems">
            <div className="space-y-4">
              {c.challenges.map((h) => (
                <div key={h.problem} className="rounded-2xl border border-white/10 p-5">
                  <p className="font-medium">{h.problem}</p>
                  <p className="mt-2 text-slate-400">{h.solution}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        <div className="mt-16 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 p-8 text-center">
          <h2 className="text-2xl font-bold">Need something like this?</h2>
          <Link href="/#contact" className="mt-5 inline-block rounded-full bg-white px-6 py-3 font-semibold text-black">
            Start a project
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
