"use client";
import { createElement, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EASE } from "@/lib/motion";

/** Teks muncul kata demi kata dari balik masking.
 *  Observer dipasang di wrapper (bukan di kata yang tersembunyi) supaya terpicu dengan benar. */
export default function TextReveal({ text, as = "h2", className = "", delay = 0 }: { text: string; as?: "h2" | "h3" | "p"; className?: string; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return createElement(as, { ref, className: `flex flex-wrap gap-x-[0.28em] ${className}`, "aria-label": text },
    text.split(" ").map((w, i) => (
      <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em]">
        <motion.span className="inline-block" initial={{ y: "110%" }} animate={inView ? { y: 0 } : undefined} transition={{ duration: 0.8, delay: delay + i * 0.07, ease: EASE }}>{w}</motion.span>
      </span>
    )));
}
