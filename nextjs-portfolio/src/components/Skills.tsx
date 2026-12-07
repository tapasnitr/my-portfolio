"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, skillGroups } from "@/data/site";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./Motion";

// skill name -> name used in a project stack, where they differ
const alias: Record<string, string> = { "Tailwind CSS": "Tailwind", "Vector DBs": "Vector DB" };
const usedIn = (skill: string) => projects.filter((p) => p.stack.includes(alias[skill] ?? skill));

export default function Skills() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
      <SectionHeading eyebrow="Toolbox" title="Tech I use every day" text="Select a highlighted skill to see where I used it." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-semibold">{g.name}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => {
                const count = usedIn(s).length;
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={!count}
                    aria-pressed={picked === s}
                    onClick={() => setPicked(picked === s ? null : s)}
                    className={`rounded-full border px-3 py-1 text-sm ${
                      picked === s
                        ? "border-cyan-400 bg-cyan-400/15 text-cyan-200"
                        : count
                          ? "border-cyan-400/30 text-slate-200 hover:bg-white/5"
                          : "border-white/10 text-slate-400"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
        {picked && (
          <p className="mt-6 text-slate-300" role="status">
            <span className="font-semibold">{picked}</span> is used in:{" "}
            {usedIn(picked).map((p, i) => (
              <span key={p.title}>
                {i > 0 && ", "}
                {p.slug || p.github ? (
                  <Link href={p.slug ? `/work/${p.slug}` : p.github!} className="text-cyan-400 hover:underline">
                    {p.title}
                  </Link>
                ) : (
                  p.title
                )}
              </span>
            ))}
          </p>
        )}
      </Reveal>
    </section>
  );
}
