"use client";

import { useState } from "react";
import { skillGroups } from "@/data/site";
import { Reveal } from "./Motion";
import SectionHeading from "./SectionHeading";
import UsedIn from "./UsedIn";

// one colour per skill group, in the same order
const colors = ["#e11d48", "#6366f1", "#0d9488", "#d97706", "#9333ea", "#0284c7"];

export default function Skills() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <SectionHeading eyebrow="Toolbox" title="Tech I use every day" text="Select a technology to see where I used it." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <div key={g.name} className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-white/5 p-5">
              <h3 className="flex items-center gap-2 font-semibold">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[i % colors.length] }} />
                {g.name}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((name) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={picked === name}
                    onClick={() => setPicked(picked === name ? null : name)}
                    className="rounded-full px-3 py-1 text-sm font-semibold text-white aria-pressed:ring-4 aria-pressed:ring-amber-300"
                    style={{ background: colors[i % colors.length] }}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <UsedIn skill={picked} />
        </div>
      </Reveal>
    </section>
  );
}
