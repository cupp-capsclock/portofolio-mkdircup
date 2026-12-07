"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import { Stagger, StaggerItem } from "./Stagger";
import { site } from "@/data/site";
import { EASE } from "@/lib/motion";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="max-w-3xl">
        <div>
          <TextReveal text="About Me" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl" />
          <motion.div aria-hidden className="mt-5 h-px w-24 origin-left bg-fg" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3, ease: EASE }} />
          <Stagger className="mt-8 space-y-4 leading-relaxed text-muted">
            <StaggerItem><p>Halo! Saya Muh. Dedy Yusuf, seorang pelajar dari SMK Karya Bhakti Brebes jurusan Teknik Komputer dan Jaringan (TJKT).</p></StaggerItem>
            <StaggerItem><p>Saya memiliki ketertarikan pada dunia teknologi, khususnya pengembangan website. Saya terus belajar dan mengembangkan kemampuan melalui berbagai proyek yang saya kerjakan secara mandiri.</p></StaggerItem>
            <StaggerItem><p>Bagi saya, setiap proyek merupakan kesempatan untuk belajar, bereksperimen, dan menciptakan sesuatu yang bermanfaat.</p></StaggerItem>
          </Stagger>
          <Reveal delay={0.1} className="mt-8">
            <dl className="divide-y divide-line border-y border-line">
              {[...site.info, ["Province", "Jawa Tengah"] as [string, string]].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                  <dt className="text-sm text-muted/80">{k}</dt><dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
