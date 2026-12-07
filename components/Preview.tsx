"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Project } from "@/data/projects";

/** Preview gaya jendela browser dengan parallax halus pada screenshot. */
export default function Preview({ project, sizes }: { project: Project; sizes: string }) {
  const host = new URL(project.url).hostname;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  return (
    <div ref={ref} className="border-b border-line bg-card p-3 sm:p-4">
      <div className="overflow-hidden rounded-xl border border-line bg-bg">
        <div className="flex items-center gap-1.5 border-b border-line bg-fg/[0.03] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-fg/25" /><span className="h-2 w-2 rounded-full bg-fg/25" /><span className="h-2 w-2 rounded-full bg-fg/25" />
          <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-fg/[0.06] px-2 py-0.5 text-[11px] text-muted">{host}</span>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          {project.thumbnail && (
            <motion.div style={{ y, scale: 1.08 }} className="absolute inset-0">
              <Image src={project.thumbnail} alt={`Screenshot website ${project.title}`} fill sizes={sizes} loading="lazy" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
