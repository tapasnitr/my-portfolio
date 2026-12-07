import type { Flow } from "@/data/architecture";

export default function FlowPicker({ flows, active, onPick }: { flows: Flow[]; active: Flow; onPick: (f: Flow) => void }) {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {flows.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={f.id === active.id}
            onClick={() => onPick(f)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              f.id === active.id ? "border-cyan-400 bg-cyan-400/15 text-cyan-200" : "border-white/15 text-slate-300 hover:bg-white/5"
            }`}
          >
            ▶ {f.label}
          </button>
        ))}
      </div>
      <ol className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-400">
        {active.steps.map((s, i) => (
          <li key={s}>
            <span className="mr-1 font-mono text-cyan-400">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}
