import TechCube from "@/components/TechCube";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import { profile } from "@/data/site";
import { Reveal } from "./Motion";

export default function Contact() {
  const subject = encodeURIComponent("Project inquiry");
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
      <div className="rounded-3xl border border-slate-900/10 dark:border-white/10 bg-gradient-to-br from-blue-100 dark:from-blue-500/15 via-violet-100 dark:via-violet-500/15 to-sky-100 dark:to-sky-500/15 p-8 text-center md:p-14">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Have a project in mind?</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-700 dark:text-slate-300">
          Tell me what you&apos;re building and your timeline. I&apos;ll reply within 24 hours with questions and an estimate.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}?subject=${subject}`}
            className="btn3d inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-white px-6 py-3 font-semibold text-white dark:text-slate-900 hover:bg-slate-700 dark:hover:bg-slate-200"
          >
            <TechCube />
            <FiMail /> Email me
          </a>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn3d inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-black hover:bg-emerald-400"
          >
            <FaWhatsapp /> WhatsApp
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 dark:border-white/10 px-6 py-3 font-medium hover:bg-slate-900/5 dark:hover:bg-white/10"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
          <a href={`mailto:${profile.email}`} className="hover:text-slate-900 dark:hover:text-white">
            {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white">
            <FiPhone /> {profile.phone}
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white">
            <FaGithub /> GitHub
          </a>
        </p>
      </div>
      </Reveal>
    </section>
  );
}
