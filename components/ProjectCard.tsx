"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Preview from "./Preview";
import ImageReveal from "./ImageReveal";
import TextReveal from "./TextReveal";
import { EASE } from "@/lib/motion";
import type { Project } from "@/data/projects";

const fade = (d: number) => ({ initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-40px" }, transition: { duration: 0.7, delay: d, ease: EASE } });

export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const d = (index % 2) * 0.15;
  return (
    <motion.article initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: d, ease: EASE }} whileHover={{ y: -4 }} whileTap={{ scale: 0.985 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors duration-300 hover:border-fg/30">
      <button onClick={onOpen} className="text-left" aria-label={`Lihat detail ${project.title}`}>
        <ImageReveal delay={d}><Preview project={project} sizes="(min-width:768px) 50vw, 100vw" /></ImageReveal>
        <div className="p-6 pb-3">
          <div className="flex items-start justify-between gap-4">
            <TextReveal as="h3" text={project.title} delay={d + 0.2} className="font-display text-2xl font-semibold transition-transform duration-300 group-hover:translate-x-1" />
            <ArrowUpRight className="mt-1 shrink-0 text-muted/80 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:rotate-12 group-hover:text-fg" size={20} aria-hidden />
          </div>
          <motion.p {...fade(d + 0.35)} className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{project.description}</motion.p>
          <motion.ul {...fade(d + 0.45)} className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-fg/80">{t}</li>)}
          </motion.ul>
        </div>
      </button>
      <motion.div {...fade(d + 0.55)} className="mt-auto flex gap-3 p-6 pt-4">
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-fg text-sm font-medium text-bg transition duration-300 hover:bg-fg/85 active:scale-95">Live Demo <ArrowUpRight size={16} aria-hidden /></a>
        <button onClick={onOpen} className="glass inline-flex min-h-11 flex-1 items-center justify-center rounded-full text-sm font-medium transition duration-300 hover:bg-fg/10 active:scale-95">View Project</button>
      </motion.div>
    </motion.article>
  );
}
