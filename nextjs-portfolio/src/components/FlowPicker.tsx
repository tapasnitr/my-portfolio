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
              f.id === active.id ? "border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-300" : "border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/10"
            }`}
          >
            ▶ {f.label}
          </button>
        ))}
      </div>
      <ol className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
        {active.steps.map((s, i) => (
          <li key={s}>
            <span className="mr-1 font-mono text-violet-700 dark:text-violet-300">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}
