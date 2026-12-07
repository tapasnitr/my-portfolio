"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { canRun3D } from "@/lib/canRun3D";

const DeviceScene = dynamic(() => import("./DeviceScene"), { ssr: false });

// First screen of the home page: the headline beside two devices that, on scroll,
// split into interface, API and data layers.
export default function DeviceStage({ children }: { children: React.ReactNode }) {
  const [use3D, setUse3D] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLParagraphElement>(null);
  const progress = useRef(0);
  const inView = useInView(wrap);

  useEffect(() => setUse3D(canRun3D()), []);

  useEffect(() => {
    if (!use3D) return;
    const onScroll = () => {
      const el = wrap.current;
      if (!el || !intro.current || !caption.current) return;
      const range = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range));
      progress.current = p;
      const fade = Math.max(0, 1 - p * 3);
      intro.current.style.opacity = String(fade);
      intro.current.style.visibility = fade ? "visible" : "hidden";
      caption.current.style.opacity = String(Math.min(1, Math.max(0, (p - 0.5) * 3)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [use3D]);

  if (!use3D) {
    return (
      <div ref={wrap}>
        {children}
        <div className="mx-auto max-w-6xl px-6 pt-10">
          <Image
            src="/projects/brhad-home.png"
            alt="Brhad Mrdanga store, one of my web apps"
            width={1440}
            height={655}
            className="h-auto w-full rounded-xl border border-white/10 shadow-2xl shadow-cyan-500/20"
          />
        </div>
      </div>
    );
  }

  return (
    <div ref={wrap} className="relative h-[220vh]">
      <div className="sticky top-[69px] flex h-[calc(100vh-69px)] items-center overflow-hidden">
        <div className="absolute inset-0">
          <DeviceScene progress={progress} running={inView} />
        </div>
        <div ref={intro} className="pointer-events-none relative w-full [&_a]:pointer-events-auto">
          {children}
        </div>
        <p ref={caption} style={{ opacity: 0 }} className="absolute inset-x-0 top-6 text-center text-2xl font-bold">
          What&apos;s inside every app I build
        </p>
      </div>
    </div>
  );
}
