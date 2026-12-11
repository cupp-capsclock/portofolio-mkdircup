"use client";
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import CertificateModal from "./CertificateModal";
import { Stagger, StaggerItem } from "./Stagger";
import { experience as xp } from "@/data/experience";
import { EASE } from "@/lib/motion";

export default function Experience() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => { setOpen(false); trigger.current?.focus(); }, []);

  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionTitle title="Experience & Certification" subtitle="Pengalaman Praktik Kerja Lapangan beserta sertifikat resminya." />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-14">
        <div>
          <Reveal>
            <h3 className="font-display text-2xl font-semibold tracking-tight">{xp.company}</h3>
            <p className="mt-1 text-muted">{xp.activity}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-6">
            <dl className="divide-y divide-line border-y border-line text-sm">
              {([["Periode", xp.period], ["Durasi", xp.duration], ["Bidang", xp.field]] as const).map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                  <dt className="text-muted/80">{k}</dt><dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Stagger className="mt-8 space-y-4">
            {xp.items.map((it, i) => (
              <StaggerItem key={it.title}>
                <article className="glass flex gap-4 rounded-2xl p-5 transition-colors duration-300 hover:border-fg/30">
                  <span className="font-display text-sm text-muted/80" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h4 className="font-display text-lg font-semibold">{it.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{it.description}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, ease: EASE }}
          className="glass group overflow-hidden rounded-2xl transition-colors duration-300 hover:border-fg/30"
        >
          <button ref={trigger} onClick={() => setOpen(true)} aria-label="Lihat sertifikat Praktik Kerja Lapangan" className="relative block w-full border-b border-line bg-bg p-3 sm:p-4">
            <Image
              src={xp.certificate.src} alt={xp.certificate.alt} width={xp.certificate.width} height={xp.certificate.height}
              sizes="(min-width:1024px) 560px, 100vw" loading="lazy" quality={90}
              className="h-auto w-full rounded-lg border border-line transition-transform duration-500 ease-out group-hover:scale-[1.01]"
            />
            <span aria-hidden className="glass absolute bottom-6 right-6 grid h-10 w-10 place-items-center rounded-full opacity-90 sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100"><Expand size={16} /></span>
          </button>
          <div className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-display text-xl font-semibold">Praktik Kerja Lapangan</h3>
              <span className="rounded-full border border-fg/40 px-3 py-1 text-xs font-medium">{xp.result}</span>
            </div>
            <p className="mt-2 text-sm text-fg/80">{xp.company}</p>
            <p className="mt-1 text-sm text-muted">{xp.period}</p>
            <button onClick={() => setOpen(true)} className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-fg px-6 text-sm font-medium text-bg transition duration-300 hover:bg-fg/85 active:scale-95 sm:w-auto">View Certificate</button>
          </div>
        </motion.article>
      </div>

      <AnimatePresence>{open && <CertificateModal onClose={close} />}</AnimatePresence>
    </section>
  );
}
