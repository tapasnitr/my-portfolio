import type { ScreenKind } from "@/data/showcase";

// Simple drawings of a screen, used until a real screenshot exists.
export default function MockScreen({ kind, color }: { kind: ScreenKind; color: string }) {
  const grey = "rounded bg-slate-200";
  const accent = { background: color };
  const soft = { background: `${color}26` };

  const body = {
    store: (
      <div className="grid h-full grid-cols-4 gap-[4%]">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="flex flex-col gap-1">
            <span className="flex-1 rounded" style={i % 3 ? soft : accent} />
            <span className={`h-1.5 ${grey}`} />
          </div>
        ))}
      </div>
    ),
    payment: (
      <div className="mx-auto flex h-full w-3/5 flex-col justify-center gap-2">
        <span className={`h-5 ${grey}`} />
        <span className={`h-5 ${grey}`} />
        <span className="grid h-7 place-items-center rounded text-[10px] font-bold text-white" style={accent}>
          Pay now
        </span>
        <span className="text-center text-[10px] font-semibold text-emerald-600">✓ Signature verified</span>
      </div>
    ),
    tracking: (
      <div className="flex h-full flex-col justify-center gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full" style={i < 3 ? accent : soft} />
            <span className={`h-3 ${grey}`} style={{ width: `${70 - i * 9}%` }} />
          </div>
        ))}
      </div>
    ),
    chart: (
      <div className="flex h-full flex-col gap-2">
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-8 rounded" style={soft} />
          ))}
        </div>
        <div className="flex flex-1 items-end gap-[3%]">
          {[40, 65, 50, 80, 60, 92, 75, 100].map((h, i) => (
            <span key={i} className="flex-1 rounded-t" style={{ ...accent, height: `${h}%` }} />
          ))}
        </div>
      </div>
    ),
    exam: (
      <div className="flex h-full gap-3">
        <div className="flex flex-1 flex-col gap-2">
          <span className={`h-3 w-4/5 ${grey}`} />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="flex flex-1 items-center rounded border px-2" style={i === 1 ? { ...soft, borderColor: color } : { borderColor: "#e2e8f0" }}>
              <span className="h-2 w-2 rounded-full" style={accent} />
            </span>
          ))}
        </div>
        <div className="w-1/4">
          <span className="block rounded py-1 text-center text-[10px] font-bold text-white" style={accent}>
            ⏱ 42:10
          </span>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="h-4 rounded" style={i < 7 ? soft : { background: "#e2e8f0" }} />
            ))}
          </div>
        </div>
      </div>
    ),
    chat: (
      <div className="flex h-full flex-col justify-end gap-2">
        <span className="h-6 w-1/2 self-end rounded-lg" style={accent} />
        <div className="w-4/5 space-y-1.5 rounded-lg p-2" style={soft}>
          <span className="block h-2 rounded bg-white" />
          <span className="block h-2 w-2/3 rounded bg-white" />
          <span className="inline-block rounded px-1.5 text-[9px] font-bold text-white" style={accent}>
            Source 1
          </span>
        </div>
        <span className={`h-6 ${grey}`} />
      </div>
    ),
    list: (
      <div className="flex h-full flex-col justify-between">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-2 border-b border-slate-100 pb-1">
            <span className="h-4 w-4 rounded-full" style={soft} />
            <span className={`h-2.5 flex-1 ${grey}`} />
            <span className="h-3 w-10 rounded-full" style={i % 2 ? soft : accent} />
          </div>
        ))}
      </div>
    ),
  }[kind];

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="h-[9%] shrink-0" style={accent} />
      <div className="min-h-0 flex-1 p-[4%]">{body}</div>
    </div>
  );
}
