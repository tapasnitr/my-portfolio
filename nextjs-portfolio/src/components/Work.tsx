import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Showcase from "./Showcase";

export default function Work() {
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Selected work"
        title="Products I've built and shipped"
        text="Each one started with a business problem. Here's what I built and what it does."
      />
      <Showcase />

      <h3 className="mb-4 mt-14 text-xl font-semibold">More projects</h3>
      {/* the list is rendered twice so the slide can loop without a gap */}
      <div className="marquee">
        <div className="marquee-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy || undefined}>
              {more.map((p) => {
          const name = p.title.split(":")[0];
          const href = p.slug ? `/work/${p.slug}` : p.github;
          const external = !p.slug;
          const body = (
            <>
              {p.image ? (
                // eager: lazy loading leaves cards blank as they slide into view
                <Image src={p.image} alt="" width={640} height={360} loading="eager" className="h-40 w-full object-cover object-top" />
              ) : (
                <span className="grid h-40 w-full place-items-center bg-gradient-to-br from-blue-500 to-violet-600 text-5xl font-bold text-white">
                  {name[0]}
                </span>
              )}
              <span className="flex flex-1 flex-col p-4">
                <span className="text-xs font-medium text-violet-700 dark:text-violet-300">{p.tag}</span>
                <span className="mt-1 flex items-center justify-between gap-2">
                  <span className="truncate text-lg font-semibold">{name}</span>
                  {href && <FiArrowUpRight className="shrink-0 text-violet-700 dark:text-violet-300" />}
                </span>
                <span className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{p.summary}</span>
                <span className="mt-auto truncate pt-3 text-xs text-slate-500 dark:text-slate-400">{p.stack.slice(0, 3).join(" · ")}</span>
              </span>
            </>
          );
          const box = "flex h-full flex-col overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-white/5";
          return (
            <li key={p.title} className="w-80 shrink-0">
              {href ? (
                <a href={href} tabIndex={copy ? -1 : undefined} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={`${box} transition hover:-translate-y-0.5 hover:shadow-lg`}>
                  {body}
                </a>
              ) : (
                <div className={box}>{body}</div>
              )}
            </li>
          );
        })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
