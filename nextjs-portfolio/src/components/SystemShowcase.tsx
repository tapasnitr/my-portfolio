"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { heroDiagram } from "@/data/architecture";
import { canRun3D } from "@/lib/canRun3D";
import { DiagramSvg } from "./FlowDiagram";
import FlowPicker from "./FlowPicker";

const SystemScene = dynamic(() => import("./SystemScene"), { ssr: false });

export default function SystemShowcase() {
  const [flow, setFlow] = useState(heroDiagram.flows[0]);
  const [hover, setHover] = useState<string | null>(null);
  const [use3D, setUse3D] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  useEffect(() => setUse3D(canRun3D()), []);

  const node = heroDiagram.nodes.find((n) => n.id === hover);

  return (
    <div ref={ref} className="mt-12 rounded-3xl border border-white/10 bg-[#090b14]/90 p-5">
      <p className="mb-3 text-sm text-slate-400">How I design systems. Run a request:</p>
      <FlowPicker flows={heroDiagram.flows} active={flow} onPick={setFlow} />
      <div className="mt-3">
        {use3D ? (
          <div className="h-[420px]">
            <SystemScene diagram={heroDiagram} flow={flow} running={inView} onHover={setHover} />
          </div>
        ) : (
          <DiagramSvg diagram={heroDiagram} flow={flow} />
        )}
      </div>
      {use3D && (
        <p className="min-h-6 text-center text-sm text-cyan-200">{node ? `${node.label}: ${node.info}` : "Hover a block for details"}</p>
      )}
    </div>
  );
}
