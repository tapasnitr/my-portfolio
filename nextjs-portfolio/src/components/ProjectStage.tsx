"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/site";
import { showcase } from "@/data/showcase";
import MockScreen from "./MockScreen";
import TechCube from "./TechCube";

export default function ProjectStage({ project }: { project: Project }) {
  const look = showcase[project.slug!];
  const [active, setActive] = useState(0);
  const feature = look.features[active];
  const phone = feature.phone ?? look.phoneImage;

  return (
    <article
      className="stage3d flex flex-col overflow-hidden rounded-3xl border border-slate-900/10 dark:border-white/10 p-5"
      style={{ "--accent": look.color } as React.CSSProperties}
    >
      <div className="stage3d-scene mx-auto w-full max-w-sm">
        <div className="stage3d-rig">
          <div className="stage3d-laptop">
            <div className="stage3d-lid">
              <div key={active} className="stage3d-screen">
                {feature.image ? (
                  <Image src={feature.image} alt={`${project.title}: ${feature.name}`} fill loading="eager" sizes="500px" className="bg-white object-contain" />
                ) : (
                  <MockScreen kind={feature.screen} color={look.color} />
                )}
              </div>
            </div>
            <div className="stage3d-deck" />
          </div>

          <div className="stage3d-phone" aria-hidden="true">
            <div key={active} className="stage3d-screen !rounded-[0.6rem]">
              {phone ? (
                <Image src={phone} alt={`${project.title} on a phone`} fill loading="eager" sizes="200px" className="bg-white object-cover object-top" />
              ) : (
                <MockScreen kind={feature.screen === "chart" ? "list" : "chart"} color={look.color} />
              )}
            </div>
          </div>

          {look.chips.map((c, i) => (
            <span key={c} className={`stage3d-chip stage3d-chip-${i}`}>
              {c}
            </span>
          ))}
        </div>
        <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">{feature.image && phone ? "Real screenshots" : feature.image ? "Phone screen is an illustration" : phone ? "Laptop screen is an illustration" : "Illustration, not a product screenshot"}</p>
      </div>

      <p className="mt-4 text-xs font-semibold text-slate-600 dark:text-slate-400">{project.title}</p>
      <h3 className="mt-1 text-lg font-bold leading-snug">{look.headline}</h3>

      <div className="mt-3 flex flex-wrap gap-2">
        {look.features.map((f, i) => (
          <button
            key={f.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`rounded-full border px-3 py-1 text-xs font-medium ${i === active ? "text-white" : "border-slate-900/10 dark:border-white/10 hover:bg-slate-900/5 dark:hover:bg-white/10"}`}
            style={i === active ? { background: look.color, borderColor: look.color } : undefined}
          >
            {f.name}
          </button>
        ))}
      </div>
      <p className="mt-2 min-h-10 text-sm text-slate-600 dark:text-slate-400">{feature.text}</p>

      <div className="mt-auto pt-2">
        <Link href={`/work/${project.slug}`} className="btn3d inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white" style={{ background: look.color }}>
          <TechCube />
          Explore this project
        </Link>
      </div>
    </article>
  );
}
