export default function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="text-sm font-medium text-violet-700 dark:text-violet-300">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-slate-600 dark:text-slate-400">{text}</p>}
    </div>
  );
}
