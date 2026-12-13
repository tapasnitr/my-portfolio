"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const stages = [
  { name: "Idea", text: "You describe it. We sketch the screens and agree the scope." },
  { name: "Architecture", text: "I design the frontend, backend and data layers." },
  { name: "Code", text: "Small milestones, with a working demo each week." },
  { name: "Deploy", text: "Docker and CI/CD take it to production." },
  { name: "Live", text: "People use it, and I keep improving it." },
];

// A layer floating at its own depth inside the tilted window.
function Float({ z, className, children }: { z: number; className: string; children?: React.ReactNode }) {
  return (
    <div className={`i2l-in absolute rounded-lg ${className}`} style={{ "--z": `${z}px` } as React.CSSProperties}>
      {children}
    </div>
  );
}

function Sketch() {
  const box = "border-2 border-dashed border-violet-400";
  return (
    <>
      <Float z={20} className={`inset-x-4 top-4 h-8 ${box}`} />
      <Float z={35} className={`left-4 top-16 h-24 w-[55%] ${box}`} />
      <Float z={50} className={`right-4 top-16 h-11 w-[32%] ${box}`} />
      <Float z={50} className={`right-4 top-[7.5rem] h-11 w-[32%] ${box}`} />
      <Float z={70} className="bottom-4 left-4 bg-amber-300 px-3 py-1 text-sm font-semibold text-slate-900">
        “I have an idea…”
      </Float>
    </>
  );
}

function Architecture() {
  return (
    <>
      {[
        ["Frontend", "top-4 bg-indigo-500", 90],
        ["Backend API", "top-[4.5rem] bg-teal-500", 55],
        ["Database", "top-32 bg-amber-500", 20],
      ].map(([label, style, z]) => (
        <Float key={label} z={Number(z)} className={`inset-x-8 grid h-12 place-items-center font-semibold text-white shadow-xl ${style}`}>
          {label}
        </Float>
      ))}
    </>
  );
}

function Code() {
  const lines = ["w-2/5 bg-blue-400", "w-3/5 bg-sky-400", "ml-5 w-1/2 bg-emerald-400", "ml-5 w-2/3 bg-violet-400", "ml-5 w-1/3 bg-amber-400", "w-1/4 bg-blue-400"];
  return (
    <Float z={30} className="inset-3 space-y-3 bg-slate-900 p-4 shadow-xl">
      {lines.map((style, i) => (
        <span key={i} className={`i2l-type block h-2.5 rounded ${style}`} style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
    </Float>
  );
}

function Deploy() {
  return (
    <>
      {[
        ["Build", "top-4"],
        ["Test", "top-[4.75rem]"],
        ["Ship", "top-[8.5rem]"],
      ].map(([step, top], i) => (
        <Float key={step} z={25 + i * 25} className={`inset-x-6 flex h-12 items-center gap-3 bg-slate-900 px-4 text-sm text-white shadow-xl ${top}`}>
          <span className="w-10">{step}</span>
          <span className="h-2 flex-1 overflow-hidden rounded bg-white/15">
            <span className="i2l-type block h-full w-full bg-emerald-400" style={{ animationDelay: `${i * 0.55}s` }} />
          </span>
          <span className="text-emerald-400">✓</span>
        </Float>
      ))}
    </>
  );
}

function Live() {
  return (
    <>
      <Float z={20} className="inset-x-4 top-4 h-9 bg-gradient-to-r from-blue-500 to-violet-600" />
      <Float z={40} className="left-4 top-16 h-24 w-[55%] bg-sky-500" />
      <Float z={40} className="right-4 top-16 h-11 w-[32%] bg-teal-500" />
      <Float z={40} className="right-4 top-[7.5rem] h-11 w-[32%] bg-amber-500" />
      <Float z={85} className="-right-3 -top-3 flex items-center gap-2 !rounded-full bg-emerald-500 px-4 py-1.5 text-sm font-bold text-white shadow-xl">
        <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> LIVE
      </Float>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="i2l-user absolute bottom-3 grid h-8 w-8 place-items-center rounded-full bg-violet-600 text-sm shadow-lg" style={{ left: `${12 + i * 22}%`, animationDelay: `${i * 0.3}s` }}>
          🙂
        </span>
      ))}
    </>
  );
}

const scenes = [Sketch, Architecture, Code, Deploy, Live];

export default function IdeaToLive() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const Scene = scenes[active];

  // plays by itself while on screen, until the visitor picks a stage
  useEffect(() => {
    if (!auto || !inView || reduced) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % stages.length), 3000);
    return () => clearInterval(timer);
  }, [auto, inView, reduced]);

  return (
    <div
      ref={ref}
      className="mb-8 grid items-center gap-8 rounded-3xl border border-slate-900/10 dark:border-white/10 bg-gradient-to-br from-blue-100 via-violet-100 to-sky-100 dark:from-blue-500/15 dark:via-violet-500/15 dark:to-sky-500/15 p-6 md:grid-cols-2 md:p-10"
    >
      <div>
        <h3 className="text-2xl font-bold">From idea to live</h3>
        <ol className="mt-5 space-y-2">
          {stages.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setActive(i);
                  setAuto(false);
                }}
                className={`flex w-full gap-3 rounded-xl p-3 text-left transition ${i === active ? "bg-white dark:bg-slate-800 shadow-lg" : "hover:bg-slate-900/5 dark:hover:bg-white/10"}`}
              >
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold text-white ${i <= active ? "bg-violet-600" : "bg-slate-400"}`}>
                  {i + 1}
                </span>
                <span>
                  <span className="font-semibold">{s.name}</span>
                  {i === active && <span className="block text-sm text-slate-600 dark:text-slate-400">{s.text}</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid h-80 place-items-center [perspective:1100px]" aria-hidden="true">
        <div className="i2l-window relative h-48 w-72 rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-slate-800 shadow-2xl sm:h-52 sm:w-80">
          <div key={active} className="absolute inset-0 [transform-style:preserve-3d]">
            <Scene />
          </div>
        </div>
      </div>
    </div>
  );
}
