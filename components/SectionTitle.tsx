import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

export default function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10 md:mb-14">
      <TextReveal text={title} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl" />
      {subtitle && <Reveal delay={0.25}><p className="mt-3 max-w-xl text-muted">{subtitle}</p></Reveal>}
    </div>
  );
}
