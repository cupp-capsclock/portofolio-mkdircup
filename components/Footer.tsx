"use client";
import { ArrowUp, Github } from "lucide-react";
import { motion } from "framer-motion";
import Logo from "./Logo";
import { site } from "@/data/site";
import { EASE } from "@/lib/motion";
import { scrollToTarget } from "@/lib/scroll";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}
        className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5"><Logo part="mc" className="h-7" /><Logo part="word" className="h-3.5" /><span className="sr-only">MkdirCup</span></div>
          <div className="space-y-1 text-sm text-muted">
            <p>© {new Date().getFullYear()} Muh. Dedy Yusuf. All Rights Reserved.</p>
            <p>Designed &amp; Developed by MkdirCup.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="glass grid h-12 w-12 place-items-center rounded-full transition duration-300 hover:bg-fg/10 active:scale-90"><Github size={20} /></a>
          <button onClick={() => scrollToTarget(0)} aria-label="Kembali ke atas" className="group glass grid h-12 w-12 place-items-center overflow-hidden rounded-full transition duration-300 hover:bg-fg hover:text-bg active:scale-90">
            <ArrowUp size={20} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
