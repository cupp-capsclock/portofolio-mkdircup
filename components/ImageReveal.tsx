"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EASE } from "@/lib/motion";

/** Reveal gambar dengan masking (clip-path) + translate + opacity.
 *  Observer dipasang di wrapper yang tidak ter-clip, karena elemen ber-clip-path 0% tidak pernah terdeteksi masuk viewport.
 *  `trigger`: bila diberikan, animasi berjalan saat bernilai true (mis. setelah intro). */
export default function ImageReveal({ children, delay = 0, className, circle = false, trigger }: { children: React.ReactNode; delay?: number; className?: string; circle?: boolean; trigger?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const go = trigger === undefined ? inView : trigger;
  const anim = { opacity: 1, y: 0, clipPath: circle ? "circle(75% at 50% 50%)" : "inset(0% 0% 0% 0% round 24px)" };
  return (
    <div ref={ref} className={className}>
      <motion.div initial={{ opacity: 0, y: 30, clipPath: circle ? "circle(0% at 50% 50%)" : "inset(100% 0% 0% 0% round 24px)" }} animate={go ? anim : undefined} transition={{ duration: 1.1, delay, ease: EASE }}>
        {children}
      </motion.div>
    </div>
  );
}
