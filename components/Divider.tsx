"use client";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

/** Garis transisi antar-section, terbuka saat masuk viewport. */
export default function Divider() {
  return (
    <div className="mx-auto max-w-6xl px-5" aria-hidden>
      <motion.div className="h-px origin-left bg-line" initial={{ scaleX: 0.001 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 1.2, ease: EASE }} />
    </div>
  );
}
