"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { site } from "@/data/site";
import ImageReveal from "./ImageReveal";
import { useIntro } from "./IntroProvider";
import { EASE } from "@/lib/motion";
import { scrollToTarget } from "@/lib/scroll";

const words = ["MUH.", "DEDY", "YUSUF"];

export default function Hero() {
  const { ready } = useIntro();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const go = (e: React.MouseEvent, h: string) => { e.preventDefault(); scrollToTarget(h); };
  const up = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : undefined, transition: { duration: 0.8, delay: d, ease: EASE } });

  return (
    <section ref={ref} id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20">
      <motion.div style={{ y: yBg }} className="pointer-events-none absolute inset-0"><div className="grid-bg absolute inset-0" aria-hidden /></motion.div>
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.2fr_1fr]">
        <div className="order-2 md:order-1">
          <motion.p {...up(0.1)} className="text-muted">Hi, I&apos;m</motion.p>
          <h1 aria-label="MUH. DEDY YUSUF" className="mt-2 flex flex-wrap gap-x-4 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            {words.map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-1" aria-hidden>
                <motion.span className="inline-block" initial={{ y: "110%" }} animate={ready ? { y: 0 } : undefined} transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: EASE }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p {...up(0.5)} className="mt-4 text-xl text-fg/80 sm:text-2xl">{site.headline}</motion.p>
          <motion.p {...up(0.65)} className="mt-3 italic text-muted">&ldquo;{site.tagline}&rdquo;</motion.p>
          <motion.p {...up(0.8)} className="mt-6 max-w-xl leading-relaxed text-muted">
            Saya adalah siswa jurusan Teknik Komputer dan Jaringan yang memiliki ketertarikan dalam pengembangan website dan teknologi. Saya senang membangun berbagai proyek digital, mempelajari teknologi baru, serta mengembangkan ide menjadi sebuah karya nyata.
          </motion.p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a {...up(1.0)} href="#projects" onClick={(e) => go(e, "#projects")} className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-bg transition duration-300 hover:bg-fg/85 active:scale-95">View My Projects <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></motion.a>
            <motion.a {...up(1.1)} href="#contact" onClick={(e) => go(e, "#contact")} className="glass inline-flex min-h-12 items-center rounded-full px-6 text-sm font-medium transition duration-300 hover:bg-fg/10 active:scale-95">Contact Me</motion.a>
            <motion.a {...up(1.2)} href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="glass grid h-12 w-12 place-items-center rounded-full transition duration-300 hover:-translate-y-0.5 hover:bg-fg/10 active:scale-95"><Github size={20} /></motion.a>
          </div>
        </div>
        <motion.div style={{ y: yPhoto }} className="order-1 mx-auto w-52 sm:w-60 md:order-2 md:w-72 lg:w-80">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <ImageReveal circle trigger={ready}>
              <div className="relative aspect-square overflow-hidden rounded-full border border-line">
                <motion.div initial={{ scale: 1.1 }} animate={ready ? { scale: 1 } : undefined} transition={{ duration: 1.6, ease: EASE }} className="absolute inset-0">
                  <Image src="/profile.jpg" alt="Foto Muh. Dedy Yusuf" fill priority sizes="(min-width:1024px) 320px, (min-width:768px) 288px, 240px" className="rounded-full object-cover object-[50%_35%] grayscale contrast-110 brightness-110" />
                </motion.div>
              </div>
            </ImageReveal>
          </motion.div>
        </motion.div>
      </div>
      <motion.a href="#about" onClick={(e) => go(e, "#about")} aria-label="Scroll ke bawah" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-line pt-2 sm:flex">
        <motion.span animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="h-1.5 w-1 rounded-full bg-fg" />
      </motion.a>
    </section>
  );
}
