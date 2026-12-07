"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Intro from "./Intro";

const Ctx = createContext({ ready: false });
export const useIntro = () => useContext(Ctx);

export default function IntroProvider({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(true);
  const [ready, setReady] = useState(false);
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    timers.current.forEach(clearTimeout);
    setShow(false);
    timers.current = [window.setTimeout(() => setReady(true), 250)];
  }, []);

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("intro-seen"); sessionStorage.setItem("intro-seen", "1"); } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShow(false); setReady(true); return; }
    document.documentElement.style.overflow = "hidden";
    timers.current = [window.setTimeout(() => setShow(false), 2300), window.setTimeout(() => setReady(true), 2550)];
    return () => timers.current.forEach(clearTimeout);
  }, []);

  useEffect(() => { if (!show) document.documentElement.style.overflow = ""; }, [show]);

  return (
    <Ctx.Provider value={{ ready }}>
      <Intro show={show} onSkip={finish} />
      {children}
    </Ctx.Provider>
  );
}
