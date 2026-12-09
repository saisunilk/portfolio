import { motion } from "framer-motion";
import { Download, Github, Linkedin } from "lucide-react";
import { profile } from "../data/content";

export default function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative flex min-h-screen items-center pt-16">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
            Open to internships and full-time roles
          </p>

          <h1 className="mt-8 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            Sunil Kukka<span className="block text-muted">Full Stack Developer</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            I build MERN and TypeScript applications with solid backends, and AI features on top of them: Gemini chat, embeddings and retrieval-augmented generation over your own documents.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="rounded-full bg-accent px-6 py-3 font-medium text-ink transition-opacity hover:opacity-90">View projects</a>
            <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 transition-colors hover:border-accent hover:text-accent">
              <Download size={16} aria-hidden /> Download resume
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-full p-3 text-muted transition-colors hover:text-text"><Github size={20} /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-full p-3 text-muted transition-colors hover:text-text"><Linkedin size={20} /></a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
