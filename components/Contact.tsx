import { Github, Mail, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import { Stagger, StaggerItem } from "./Stagger";
import { site } from "@/data/site";

export default function Contact() {
  const items = [
    { icon: Github, label: "GitHub", value: `github.com/${site.githubHandle}`, href: site.github },
    ...(site.email ? [{ icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
    { icon: MapPin, label: "Location", value: "Brebes, Jawa Tengah, Indonesia", href: undefined as string | undefined },
  ];
  const cta = site.email ? `mailto:${site.email}` : site.github;
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="max-w-3xl">
        <div>
          <TextReveal text="Get In Touch" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl" />
          <Reveal delay={0.2}><p className="mt-3 max-w-xl text-muted">Have an idea or project in mind? Feel free to get in touch.</p></Reveal>
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
            {items.map(({ icon: Icon, label, value, href }) => {
              const inner = (<><Icon size={22} aria-hidden /><div className="min-w-0"><p className="text-sm text-muted/80">{label}</p><p className="truncate">{value}</p></div></>);
              const cls = "flex items-center gap-4 rounded-2xl border border-line bg-card p-5 transition duration-300";
              return (
                <StaggerItem key={label}>
                  {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={`${cls} hover:-translate-y-0.5 hover:border-fg/30 active:scale-[0.99]`}>{inner}</a> : <div className={cls}>{inner}</div>}
                </StaggerItem>
              );
            })}
          </Stagger>
          <Reveal delay={0.3} className="mt-8">
            <a href={cta} target={site.email ? undefined : "_blank"} rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-fg px-7 text-sm font-medium text-bg transition duration-300 hover:bg-fg/85 active:scale-95">Contact Me</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
