"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { stations } from "@/data/stations";
import { canRun3D } from "@/lib/canRun3D";

const WorldScene = dynamic(() => import("./WorldScene"), { ssr: false });
const KEY = "portfolio-3d";

// The 3D layer behind the home page, plus its node map and on/off switch.
export default function SystemWorld() {
  const [supported, setSupported] = useState(false);
  const [on, setOn] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const ok = canRun3D();
    setSupported(ok);
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    setOn(ok && saved !== "off");
  }, []);

  useEffect(() => {
    if (!on) return;
    document.documentElement.classList.add("world");
    // the gaps change the page height, so re-apply a link such as /#work
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });

    const onScroll = () => {
      let id = "top";
      for (const s of stations) {
        const el = document.getElementById(`node-${s.id}`);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 2) id = s.id;
      }
      setActive(id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("world");
    };
  }, [on]);

  if (!supported) return null;

  const toggle = () => {
    try {
      localStorage.setItem(KEY, on ? "off" : "on");
    } catch {}
    setOn(!on);
  };

  return (
    <>
      {on && (
        <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
          <WorldScene />
        </div>
      )}
      <nav
        aria-label="System map"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-white/10 bg-[#07070c]/90 p-1.5 text-xs backdrop-blur"
      >
        {on &&
          stations.map((s) => (
            <a
              key={s.id}
              href={s.id === "top" ? "#top" : `#node-${s.id}`}
              aria-current={active === s.id}
              className={`rounded-full px-3 py-1.5 ${active === s.id ? "bg-cyan-400 font-semibold text-black" : "hidden text-slate-400 hover:text-white lg:block"}`}
            >
              {s.node}
            </a>
          ))}
        <button type="button" onClick={toggle} className="rounded-full border border-white/15 px-3 py-1.5 text-slate-200 hover:bg-white/10">
          {on ? "Turn 3D off" : "Turn 3D on"}
        </button>
      </nav>
    </>
  );
}
