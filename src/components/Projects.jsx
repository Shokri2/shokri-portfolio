import { ArrowUpRight, Check, Github, Lock } from "lucide-react";
import { earlyWork, featuredProjects } from "../data.js";
import ProjectVisual from "./ProjectVisual.jsx";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead
          index="02"
          kicker="Selected work"
          title={
            <>
              Case studies, <span className="text-primary">shipped end to end.</span>
            </>
          }
        />
        <div className="space-y-10">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug}>
              <article className="group grid overflow-hidden rounded-2xl border border-border bg-card/60 transition-colors hover:border-primary/50 md:grid-cols-2">
                <div
                  className={`min-h-[300px] border-b md:border-b-0 border-border bg-background/40 ${i % 2 ? "md:order-2 md:border-l" : "md:border-r"}`}
                >
                  <ProjectVisual p={p} index={i} />
                </div>
                <div className="flex flex-col p-6 md:p-10">
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    {p.kind}
                  </div>
                  <h3 className="font-display mt-3 text-3xl md:text-4xl font-bold tracking-tight">
                    {p.name}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{p.summary}</p>
                  <ul className="mt-6 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm">
                        <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3 pt-2">
                    {p.private ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-border px-5 py-2.5 font-mono text-xs text-muted-foreground">
                        <Lock size={14} /> Private repository
                      </span>
                    ) : (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition hover:border-primary hover:text-primary"
                      >
                        <Github size={16} /> Source code <ArrowUpRight size={14} />
                      </a>
                    )}
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                      >
                        Live demo <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24 mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Where it started
            </div>
            <h3 className="font-display mt-2 text-2xl md:text-3xl font-bold">Early work</h3>
          </div>
        </Reveal>
        <div className="divide-y divide-border border-y border-border">
          {earlyWork.map((w, i) => (
            <Reveal key={w.name} delay={i * 0.08}>
              <div className="group grid gap-3 py-6 md:grid-cols-[60px_1fr_auto] md:items-center transition-colors hover:bg-card/40 md:px-4">
                <span className="font-mono text-xs text-muted-foreground">
                  /{String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
                    {w.name}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{w.summary}</p>
                  <div className="mt-2 flex gap-2 font-mono text-[11px] text-muted-foreground">
                    {w.tech.join(" / ")}
                  </div>
                </div>
                <div className="flex gap-4 text-sm">
                  {w.demo && (
                    <a
                      href={w.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      Demo <ArrowUpRight size={14} />
                    </a>
                  )}
                  <a
                    href={w.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
                  >
                    Code <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
