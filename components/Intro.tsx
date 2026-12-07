"use client";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import { EASE } from "@/lib/motion";

/** Intro sinematik: selalu hitam-putih agar identitas konsisten di semua tema. */
export default function Intro({ show, onSkip }: { show: boolean; onSkip: () => void }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div id="intro" key="intro" role="status" aria-label="Memuat MkdirCup" exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-black text-white">
          <motion.div aria-hidden className="absolute h-[70vmin] w-[70vmin] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(255,255,255,.14), transparent)" }}
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: EASE }} />
          <motion.div className="relative flex flex-col items-center gap-6" exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <motion.div initial={{ opacity: 0, scale: 1.08, filter: "blur(12px)", clipPath: "inset(0 100% 0 0)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)", clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }} className="relative w-[46vw] max-w-[200px]">
              <Logo part="mc" className="block w-full text-white/45 overflow-hidden">
                <motion.span className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white to-transparent"
                  initial={{ left: "-40%" }} animate={{ left: "120%" }} transition={{ duration: 0.8, delay: 1.0, ease: "easeInOut" }} />
              </Logo>
              <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 1.5 }}>
                <Logo part="mc" className="block w-full text-white" />
              </motion.div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.8, delay: 0.7, ease: EASE }} className="w-[56vw] max-w-[250px]">
              <Logo part="word" className="block w-full text-white" />
            </motion.div>
            <span className="sr-only">MkdirCup</span>
          </motion.div>
          <button onClick={onSkip} className="absolute bottom-8 min-h-11 rounded-full border border-white/20 px-5 text-sm text-white/70 transition-colors hover:text-white">Skip intro</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
