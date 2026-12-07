import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { profile, stats } from "@/data/site";
import { CountUp } from "./Motion";
import DeviceStage from "./DeviceStage";
import SystemShowcase from "./SystemShowcase";

export default function Hero() {
  return (
    <header id="top" className="relative overflow-x-clip">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/20 to-violet-500/20 blur-3xl" />
      <DeviceStage>
      <div className="mx-auto max-w-6xl px-6 pt-12 md:pt-0">
      <div className="md:max-w-[34rem]">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Available for new projects
        </span>

        <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-5xl">
          I build and scale{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
            SaaS, EdTech &amp; e-commerce
          </span>{" "}
          platforms
        </h1>
        <p className="mt-6 text-lg text-slate-400">{profile.sub}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 font-semibold text-black transition hover:opacity-90"
          >
            Start a project
          </a>
          <a
            href="#work"
            className="rounded-full border border-white/15 px-6 py-3 font-medium text-slate-200 transition hover:bg-white/5"
          >
            See my work
          </a>
          <a href="/resume" className="px-3 py-3 text-sm font-medium text-cyan-300 hover:underline">
            Hiring? Recruiter view →
          </a>
          <div className="ml-2 flex items-center gap-4 text-2xl text-slate-400">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white">
              <FaGithub />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white">
              <FaLinkedin />
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-emerald-400">
              <FaWhatsapp />
            </a>
          </div>
        </div>

      </div>
      </div>
      </DeviceStage>

      <div className="relative mx-auto max-w-6xl px-6 pb-16">
        <dl className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <dt className="text-3xl font-bold">
                <CountUp value={s.value} />
              </dt>
              <dd className="mt-1 text-sm text-slate-400">{s.label}</dd>
            </div>
          ))}
        </dl>

        <SystemShowcase />
      </div>
    </header>
  );
}
