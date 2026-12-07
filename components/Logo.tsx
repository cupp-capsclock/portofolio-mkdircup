import { LOGO } from "@/lib/logo";

type Props = { part: "mc" | "word"; className?: string; style?: React.CSSProperties; children?: React.ReactNode };

/** Logo MkdirCup sebagai mask: warnanya mengikuti `currentColor` (otomatis cocok dark/light). */
export default function Logo({ part, className = "", style, children }: Props) {
  const { src, ratio } = LOGO[part];
  const mask = `url(${src})`;
  return (
    <span aria-hidden className={`relative inline-block bg-current ${className}`}
      style={{ aspectRatio: ratio, maskImage: mask, WebkitMaskImage: mask, maskSize: "100% 100%", WebkitMaskSize: "100% 100%", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", ...style }}>
      {children}
    </span>
  );
}
