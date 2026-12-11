"use client";
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Expand } from "lucide-react";
import SectionTitle from "./SectionTitle";
import CertificateModal from "./CertificateModal";
import { experience as xp } from "@/data/experience";
import { EASE } from "@/lib/motion";

/* Semua animasi hanya memakai opacity + transform (tidak menggeser layout) dan dipicu
   oleh viewport masing-masing elemen. prefers-reduced-motion ditangani oleh
   <MotionConfig reducedMotion="user"> di SmoothScroll. */
const VIEW = { once: true, amount: 0.2, margin: "0px 0px -40px 0px" } as const;

const rise = (delay = 0, y = 24) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEW,
  transition: { duration: 0.7, delay, ease: EASE },
});

// Daftar baris periode: muncul bertahap, jeda 120ms.
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const row: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

// Card sertifikat: card masuk dulu (fade + scale-up), lalu isinya berurutan, tombol terakhir.
const certCard: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE, when: "beforeChildren", staggerChildren: 0.12, delayChildren: 0.05 } },
};
const certThumb: Variants = { hidden: { opacity: 0, scale: 1.06 }, show: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: EASE } } };
const certItem: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

export default function Experience() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => { setOpen(false); trigger.current?.focus(); }, []);

  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      {/* Judul (naik dari balik mask) lalu deskripsi dengan delay */}
      <SectionTitle title="Experience & Certification" subtitle="Pengalaman Praktik Kerja Lapangan beserta sertifikat resminya." />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-14">
        <div>
          {/* Informasi perusahaan */}
          <motion.div {...rise(0)}>
            <h3 className="font-display text-2xl font-semibold tracking-tight">{xp.company}</h3>
            <p className="mt-1 text-muted">{xp.activity}</p>
          </motion.div>

          {/* Informasi periode: baris muncul satu per satu */}
          <motion.dl variants={list} initial="hidden" whileInView="show" viewport={VIEW} className="mt-6 divide-y divide-line border-y border-line text-sm">
            {([["Periode", xp.period], ["Durasi", xp.duration], ["Bidang", xp.field]] as const).map(([k, v]) => (
              <motion.div key={k} variants={row} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                <dt className="text-muted/80">{k}</dt><dd>{v}</dd>
              </motion.div>
            ))}
          </motion.dl>

          {/* Card pengalaman: masing-masing punya trigger sendiri; delay 120ms antar card bila tampil bersamaan */}
          <div className="mt-8 space-y-4">
            {xp.items.map((it, i) => (
              <motion.article key={it.title} {...rise(i * 0.12, 28)} className="glass flex gap-4 rounded-2xl p-5 transition-colors duration-300 hover:border-fg/30">
                <span className="font-display text-sm text-muted/80" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h4 className="font-display text-lg font-semibold">{it.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{it.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Card sertifikat */}
        <motion.article variants={certCard} initial="hidden" whileInView="show" viewport={VIEW}
          className="glass group overflow-hidden rounded-2xl transition-colors duration-300 hover:border-fg/30">
          <button ref={trigger} onClick={() => setOpen(true)} aria-label="Lihat sertifikat Praktik Kerja Lapangan" className="relative block w-full overflow-hidden border-b border-line bg-bg p-3 sm:p-4">
            <motion.div variants={certThumb} className="overflow-hidden rounded-lg">
              <Image
                src={xp.certificate.src} alt={xp.certificate.alt} width={xp.certificate.width} height={xp.certificate.height}
                sizes="(min-width:1024px) 560px, 100vw" loading="lazy" quality={90}
                className="h-auto w-full rounded-lg border border-line transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </motion.div>
            <span aria-hidden className="glass absolute bottom-6 right-6 grid h-10 w-10 place-items-center rounded-full opacity-90 sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100"><Expand size={16} /></span>
          </button>
          <div className="p-6">
            <motion.div variants={certItem} className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-display text-xl font-semibold">Praktik Kerja Lapangan</h3>
              <span className="rounded-full border border-fg/40 px-3 py-1 text-xs font-medium">{xp.result}</span>
            </motion.div>
            <motion.p variants={certItem} className="mt-2 text-sm text-fg/80">{xp.company}</motion.p>
            <motion.p variants={certItem} className="mt-1 text-sm text-muted">{xp.period}</motion.p>
            <motion.div variants={certItem} className="mt-6">
              <button onClick={() => setOpen(true)} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-fg px-6 text-sm font-medium text-bg transition duration-300 hover:bg-fg/85 active:scale-95 sm:w-auto">View Certificate</button>
            </motion.div>
          </div>
        </motion.article>
      </div>

      <AnimatePresence>{open && <CertificateModal onClose={close} />}</AnimatePresence>
    </section>
  );
}
