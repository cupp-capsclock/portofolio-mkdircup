"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Monitor, Moon, Sun } from "lucide-react";

type Theme = "dark" | "light" | "system";
const options: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "dark", label: "Dark", icon: Moon },
  { value: "light", label: "Light", icon: Sun },
  { value: "system", label: "System", icon: Monitor },
];

function apply(theme: Theme) {
  const r = document.documentElement;
  const dark = theme === "dark" || (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  r.classList.add("theme-transition");
  r.classList.toggle("dark", dark);
  r.classList.toggle("light", !dark);
  r.style.colorScheme = dark ? "dark" : "light";
  window.setTimeout(() => r.classList.remove("theme-transition"), 400);
}

export default function ThemeSwitcher({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { setTheme((localStorage.getItem("theme") as Theme) || "dark"); } catch {}
  }, []);

  // Saat "system", ikuti perubahan preferensi perangkat.
  useEffect(() => {
    if (theme !== "system") return;
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const on = () => apply("system");
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [theme]);

  useEffect(() => {
    if (!open) return;
    const click = (e: MouseEvent | TouchEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", click);
    document.addEventListener("touchstart", click, { passive: true });
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", click); document.removeEventListener("touchstart", click); document.removeEventListener("keydown", key); };
  }, [open]);

  const choose = useCallback((t: Theme) => {
    setTheme(t);
    try { localStorage.setItem("theme", t); } catch {}
    apply(t);
    setOpen(false);
  }, []);

  const Current = options.find((o) => o.value === theme)!.icon;

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((v) => !v)} aria-label="Ganti tema" aria-haspopup="menu" aria-expanded={open}
        className={`grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 active:scale-90 ${className}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={theme} initial={{ rotate: -90, opacity: 0, scale: 0.6 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0.6 }} transition={{ duration: 0.2 }}>
            <Current size={20} />
          </motion.span>
        </AnimatePresence>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul role="menu" initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }} transition={{ duration: 0.18 }}
            className="absolute right-0 top-full mt-2 w-40 origin-top-right overflow-hidden rounded-xl border border-line bg-card p-1 text-fg shadow-lg">
            {options.map(({ value, label, icon: Icon }) => (
              <li key={value} role="none">
                <button role="menuitemradio" aria-checked={theme === value} onClick={() => choose(value)}
                  className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm transition-colors hover:bg-fg/10 ${theme === value ? "bg-fg/5" : ""}`}>
                  <Icon size={16} aria-hidden /> <span className="flex-1 text-left">{label}</span>
                  {theme === value && <Check size={14} aria-hidden />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
