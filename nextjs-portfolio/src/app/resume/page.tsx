import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { achievements, education, experience, profile, projects, services, skillGroups } from "@/data/site";

export const metadata: Metadata = { title: `${profile.name} | Recruiter view` };

export default function ResumePage() {
  // The download button appears once the PDF is in /public.
  const hasPdf = existsSync(path.join(process.cwd(), "public", profile.resume));

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-3xl font-extrabold">{profile.name}</h1>
        <p className="mt-1 text-slate-700 dark:text-slate-300">
          {profile.role} · {profile.location}
        </p>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          <a href={`mailto:${profile.email}`} className="hover:text-slate-900 dark:hover:text-white">{profile.email}</a> · {profile.phone} ·{" "}
          <a href={profile.linkedin} className="hover:text-slate-900 dark:hover:text-white">LinkedIn</a> ·{" "}
          <a href={profile.github} className="hover:text-slate-900 dark:hover:text-white">GitHub</a>
        </p>
        {hasPdf && (
          <a href={profile.resume} download className="mt-5 inline-block rounded-full bg-slate-900 dark:bg-white px-5 py-2 text-sm font-semibold text-white dark:text-slate-900">
            Download resume (PDF)
          </a>
        )}

        <p className="mt-6 text-lg text-slate-700 dark:text-slate-300">
          I build complete products, from the first screen to deployment: web apps, mobile apps, online payments and AI features.
        </p>

        <h2 className="mt-10 text-xl font-bold text-violet-700 dark:text-violet-300">What I can do for you</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.title} className="rounded-xl border-l-4 border-violet-500 bg-violet-500/5 p-4">
              <p className="font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{s.text}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-xl font-bold text-violet-700 dark:text-violet-300">Experience</h2>
        <h3 className="mt-3 font-semibold">{experience.role} · {experience.company}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">{experience.period}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700 dark:text-slate-300">
          {experience.points.map((p) => <li key={p}>{p}</li>)}
        </ul>

        <h2 className="mt-10 text-xl font-bold text-violet-700 dark:text-violet-300">Key projects</h2>
        <ul className="mt-3 space-y-2">
          {projects.filter((p) => p.slug).map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="font-semibold hover:text-violet-700">{p.title}</Link>
              <span className="text-slate-600 dark:text-slate-400"> · {p.summary}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-xl font-bold text-violet-700 dark:text-violet-300">Skills</h2>
        <dl className="mt-3 space-y-2">
          {skillGroups.map((g) => (
            <div key={g.name} className="sm:flex">
              <dt className="w-32 shrink-0 font-semibold">{g.name}</dt>
              <dd className="text-slate-700 dark:text-slate-300">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-10 text-xl font-bold text-violet-700 dark:text-violet-300">Education</h2>
        <ul className="mt-3 space-y-1 text-slate-700 dark:text-slate-300">
          {education.map((e) => <li key={e.school}>{e.degree}, {e.school} · {e.detail}</li>)}
        </ul>

        <h2 className="mt-10 text-xl font-bold text-violet-700 dark:text-violet-300">Achievements</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700 dark:text-slate-300">
          {achievements.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </main>
      <Footer />
    </>
  );
}
