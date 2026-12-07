"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Mail, MessageCircle, X } from "lucide-react";
import { site } from "@/data/site";
import { scrollToTarget } from "@/lib/scroll";

export default function FloatingChat() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const click = (e: MouseEvent | TouchEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", click); document.addEventListener("touchstart", click, { passive: true }); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", click); document.removeEventListener("touchstart", click); document.removeEventListener("keydown", key); };
  }, [open]);

  const row = "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors hover:bg-fg/10";
  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-[55] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-label="Kontak" initial={{ opacity: 0, y: 12, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.95 }} transition={{ duration: 0.2 }}
            className="w-64 origin-bottom-right rounded-2xl border border-line bg-card p-3 text-fg shadow-xl">
            <p className="px-3 pb-2 pt-1 font-display font-semibold">Let&apos;s talk</p>
            <a className={row} href={site.github} target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden /> GitHub</a>
            {site.email && <a className={row} href={`mailto:${site.email}`}><Mail size={18} aria-hidden /> Email</a>}
            <button className={`${row} w-full text-left`} onClick={() => { setOpen(false); scrollToTarget("#contact"); }}><MessageCircle size={18} aria-hidden /> Halaman kontak</button>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button onClick={() => setOpen((v) => !v)} aria-label={open ? "Tutup panel kontak" : "Buka panel kontak"} aria-expanded={open} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
        className="grid h-13 w-13 place-items-center rounded-full bg-fg text-bg shadow-lg" style={{ width: 52, height: 52 }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? "x" : "c"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
            {open ? <X size={22} /> : <MessageCircle size={22} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
