import { skills } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead
          index="03"
          kicker="Toolkit"
          title={
            <>
              What I <span className="text-primary">work with.</span>
            </>
          }
        />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {skills.map((s, i) => (
            <Reveal
              key={s.group}
              delay={i * 0.08}
              className={`bg-background ${skills.length % 2 && i === skills.length - 1 ? "md:col-span-2" : ""}`}
            >
              <div className="h-full p-7 md:p-9">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-2xl font-semibold">{s.group}</h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(s.items.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.items.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-3.5 py-1.5 text-sm transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
