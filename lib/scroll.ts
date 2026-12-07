import type Lenis from "lenis";
let inst: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { inst = l; };
export const getLenis = () => inst;

export function scrollToTarget(target: string | number) {
  const t = target === "#home" ? 0 : target;
  if (inst) { inst.scrollTo(t, { duration: 1.3, offset: typeof t === "string" ? -64 : 0 }); return; }
  if (typeof t === "number") window.scrollTo({ top: t, behavior: "smooth" });
  else document.querySelector(t)?.scrollIntoView({ behavior: "smooth" });
}
