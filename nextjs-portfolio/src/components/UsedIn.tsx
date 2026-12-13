import Link from "next/link";
import { projects } from "@/data/site";

// skill name -> name used in a project stack, where they differ
const alias: Record<string, string> = { "Tailwind CSS": "Tailwind", "Vector DBs": "Vector DB" };

export default function UsedIn({ skill }: { skill: string | null }) {
  const used = skill ? projects.filter((p) => p.stack.includes(alias[skill] ?? skill)) : [];
  return (
    <p className="min-h-12 text-center text-slate-700 dark:text-slate-300" role="status">
      {skill &&
        (used.length ? (
          <>
            <span className="font-semibold">{skill}</span> is used in:{" "}
            {used.map((p, i) => (
              <span key={p.title}>
                {i > 0 && ", "}
                {p.slug || p.github ? (
                  <Link href={p.slug ? `/work/${p.slug}` : p.github!} className="text-violet-700 dark:text-violet-300 hover:underline">
                    {p.title.split(":")[0]}
                  </Link>
                ) : (
                  p.title
                )}
              </span>
            ))}
          </>
        ) : (
          <>
            <span className="font-semibold">{skill}</span> is part of my everyday toolkit.
          </>
        ))}
    </p>
  );
}
