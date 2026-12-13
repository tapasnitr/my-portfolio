"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { skillGroups } from "@/data/site";
import UsedIn from "./UsedIn";

// one colour per skill group, in the same order
const colors = ["#e11d48", "#6366f1", "#0d9488", "#d97706", "#9333ea", "#0284c7"];
const skills = skillGroups.flatMap((g, i) => g.items.map((name) => ({ name, group: g.name, color: colors[i % colors.length] })));

// spread the skills evenly over a sphere; the stride mixes the groups together.
// It must share no divisor with the skill count, or skills land on the same spot.
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
let stride = 7;
while (gcd(stride, skills.length) !== 1) stride++;

const points = skills.map((_, i) => {
  const k = (i * stride) % skills.length;
  const y = 1 - (2 * (k + 0.5)) / skills.length;
  const r = Math.sqrt(1 - y * y);
  const a = k * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * r, y, Math.sin(a) * r] as const;
});

export default function TechGlobe() {
  const [picked, setPicked] = useState<string | null>(null);
  const globe = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const angle = useRef({ x: -0.25, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const paused = useRef(false);
  const inView = useInView(globe);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const draw = () => {
      const el = globe.current;
      if (!el) return;
      if (!paused.current && !drag.current && !reduced) angle.current.y += 0.004;
      const { x: ax, y: ay } = angle.current;
      const rx = Math.min(el.clientWidth / 2 - 55, 330);
      const ry = el.clientHeight / 2 - 30;
      items.current.forEach((item, i) => {
        if (!item) return;
        const [px, py, pz] = points[i];
        const x = px * Math.cos(ay) + pz * Math.sin(ay);
        const z1 = pz * Math.cos(ay) - px * Math.sin(ay);
        const y = py * Math.cos(ax) - z1 * Math.sin(ax);
        const z = py * Math.sin(ax) + z1 * Math.cos(ax);
        const depth = (z + 1) / 2; // 0 at the back, 1 at the front
        item.style.transform = `translate(-50%, -50%) translate(${x * rx}px, ${y * ry}px) scale(${0.65 + depth * 0.55})`;
        item.style.opacity = String(0.35 + depth * 0.65);
        item.style.zIndex = String(Math.round(depth * 100));
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced]);

  return (
    <div className="min-w-0">
        <div
          ref={globe}
          className="relative h-[24rem] sm:h-[30rem] cursor-grab touch-pan-y select-none active:cursor-grabbing"
          onPointerEnter={(e) => (paused.current = e.pointerType === "mouse")}
          onPointerLeave={() => {
            paused.current = false;
            drag.current = null;
          }}
          onPointerDown={(e) => (drag.current = { x: e.clientX, y: e.clientY })}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
          onPointerMove={(e) => {
            if (!drag.current) return;
            angle.current.y += (e.clientX - drag.current.x) * 0.006;
            angle.current.x = Math.max(-1, Math.min(1, angle.current.x - (e.clientY - drag.current.y) * 0.006));
            drag.current = { x: e.clientX, y: e.clientY };
          }}
        >
          <div className="tech-rings" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="tech-core" aria-hidden="true">
            Your
            <br />
            product
          </div>
          {skills.map((s, i) => (
            <button
              key={s.name}
              ref={(el) => void (items.current[i] = el)}
              type="button"
                      aria-pressed={picked === s.name}
              onClick={() => setPicked(picked === s.name ? null : s.name)}
              className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold text-white opacity-0 sm:px-3.5 sm:py-1.5 sm:text-sm shadow-lg aria-pressed:ring-4 aria-pressed:ring-amber-300"
              style={{ background: s.color }}
            >
              {s.name}
            </button>
          ))}
        </div>

      <UsedIn skill={picked} />
    </div>
  );
}
