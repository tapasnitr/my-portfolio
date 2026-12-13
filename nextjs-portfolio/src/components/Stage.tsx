// One step of the page's story. The thread starts in the previous step's colour and ends in this one's.
export default function Stage({
  n,
  title,
  from,
  to,
  children,
}: {
  n: number;
  title: string;
  from: string;
  to: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ background: `linear-gradient(180deg, transparent, ${to}1f 20%, ${to}14 80%, transparent)` }}>
      <div className="flex flex-col items-center">
        <span className="h-16 w-1 rounded-full" style={{ background: `linear-gradient(${from}, ${to})` }} />
        <p className="mt-2 flex items-center gap-3 rounded-full bg-white dark:bg-slate-800 py-2 pl-2 pr-5 font-semibold shadow-lg">
          <span className="grid h-8 w-8 place-items-center rounded-full text-sm text-white" style={{ background: to }}>
            {n}
          </span>
          {title}
        </p>
      </div>
      {children}
    </div>
  );
}
