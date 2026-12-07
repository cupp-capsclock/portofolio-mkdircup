"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Preview from "./Preview";
import type { Project } from "@/data/projects";

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={project.title} onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }} transition={{ duration: 0.25 }}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-card">
        <button onClick={onClose} aria-label="Tutup" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-bg/70 text-fg"><X size={20} /></button>
        <Preview project={project} sizes="672px" />
        <div className="p-6 sm:p-8">
          <h3 className="font-display text-3xl font-semibold">{project.title}</h3>
          <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
          <h4 className="mt-6 text-sm text-muted/80">Teknologi</h4>
          <ul className="mt-2 flex flex-wrap gap-2">
            {project.tech.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-fg/80">{t}</li>)}
          </ul>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-bg transition hover:bg-fg/85">Live Demo <ArrowUpRight size={16} aria-hidden /></a>
        </div>
      </motion.div>
    </motion.div>
  );
}
