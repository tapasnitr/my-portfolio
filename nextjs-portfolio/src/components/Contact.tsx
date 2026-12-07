import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import { profile } from "@/data/site";
import { Reveal } from "./Motion";

export default function Contact() {
  const subject = encodeURIComponent("Project inquiry");
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 p-8 text-center md:p-14">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Have a project in mind?</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          Tell me what you&apos;re building and your timeline. I&apos;ll reply within 24 hours with questions and an estimate.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}?subject=${subject}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black hover:bg-slate-200"
          >
            <FiMail /> Email me
          </a>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-black hover:bg-emerald-400"
          >
            <FaWhatsapp /> WhatsApp
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-medium hover:bg-white/5"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
          <a href={`mailto:${profile.email}`} className="hover:text-white">
            {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1 hover:text-white">
            <FiPhone /> {profile.phone}
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
            <FaGithub /> GitHub
          </a>
        </p>
      </div>
      </Reveal>
    </section>
  );
}
