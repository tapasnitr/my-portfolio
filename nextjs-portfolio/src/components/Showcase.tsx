"use client";

import { useState } from "react";
import { projects } from "@/data/site";
import { filters, showcase } from "@/data/showcase";
import ProjectStage from "./ProjectStage";

export default function Showcase() {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => p.slug && showcase[p.slug] && (filter === "All" || showcase[p.slug].category === filter));

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${f === filter ? "border-violet-500 bg-violet-600 text-white" : "border-slate-900/10 dark:border-white/10 hover:bg-slate-900/5 dark:hover:bg-white/10"}`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {shown.map((p) => (
          <ProjectStage key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
