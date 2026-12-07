"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeSwitcher from "./ThemeSwitcher";
import Logo from "./Logo";
import { useIntro } from "./IntroProvider";
import { site } from "@/data/site";
import { EASE } from "@/lib/motion";
import { getLenis, scrollToTarget } from "@/lib/scroll";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { ready } = useIntro();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop(); else l?.start();
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (open) { setOpen(false); setTimeout(() => scrollToTarget(href), 450); } else scrollToTarget(href);
  };
  const ink = open ? "text-bg" : "text-fg";

  return (
    <>
      <motion.header initial={{ y: -40, opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : undefined} transition={{ duration: 0.6, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled && !open ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"}`}>
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Navigasi utama">
          <a href="#home" onClick={(e) => go(e, "#home")} aria-label="MkdirCup — ke atas" className={`flex items-center gap-2.5 transition-colors duration-300 ${ink}`}>
            <Logo part="mc" className="h-7" /><Logo part="word" className="h-3.5" />
          </a>
          <div className="flex items-center gap-1">
            <ThemeSwitcher className={ink} />
            <button onClick={() => setOpen((v) => !v)} aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="nav-overlay"
              className={`relative grid h-11 w-11 place-items-center ${ink} transition-colors duration-300`}>
              <span className={`absolute h-0.5 w-6 rounded bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-0.5 w-6 rounded bg-current transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute h-0.5 w-6 rounded bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div id="nav-overlay" key="menu" initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-[45] flex flex-col justify-center bg-fg px-8 text-bg">
            <svg className="absolute left-0 top-full h-16 w-full fill-fg" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden><path d="M0 0H100Q50 12 0 0Z" /></svg>
            <ul className="mx-auto w-full max-w-3xl">
              {site.nav.map((n, i) => (
                <li key={n.href} className="overflow-hidden border-b border-bg/15">
                  <motion.a href={n.href} onClick={(e) => go(e, n.href)} initial={{ y: "100%" }} animate={{ y: 0, transition: { delay: 0.3 + i * 0.08, duration: 0.7, ease: EASE } }} exit={{ y: "100%", transition: { duration: 0.3 } }}
                    className="block py-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{n.label}</motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
