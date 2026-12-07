import { ArrowUpRight, Github as GhIcon } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/data/site";

export default function Github() {
  return (
    <section id="github" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <Reveal className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-5">
          <GhIcon size={40} className="shrink-0" aria-hidden />
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Explore My GitHub</h2>
            <p className="mt-2 max-w-md text-muted">Check out my repositories, experiments, and development journey.</p>
            <p className="mt-3 text-sm text-fg/80">{site.githubUser} · github.com/{site.githubHandle}</p>
          </div>
        </div>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-bg transition duration-300 hover:bg-fg/85 active:scale-95">Visit GitHub <ArrowUpRight size={16} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
      </Reveal>
    </section>
  );
}
