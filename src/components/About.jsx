import { Bot, Database, Layout, Server } from "lucide-react";
import { profile } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

export default function About() {
  const layers = [
    { icon: Layout, t: "Interface", d: "React, routing, state and responsive UI" },
    { icon: Server, t: "API", d: "Express REST APIs, auth, validation, security" },
    { icon: Database, t: "Data", d: "PostgreSQL and MongoDB schemas and migrations" },
    { icon: Bot, t: "AI", d: "AI agents and speech models: TTS and ASR" },
  ];
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead
          index="01"
          kicker="About"
          title={
            <>
              Every layer, <span className="text-primary">plus AI.</span>
            </>
          }
        />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {profile.bio.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <div className="relative">
            {layers.map((l, i) => (
              <Reveal key={l.t} delay={0.1 + i * 0.12}>
                <div
                  className="group relative flex gap-4 border-l border-border py-5 pl-6 transition-colors hover:border-primary"
                  style={{ marginLeft: i * 18 }}
                >
                  <span className="absolute -left-[5px] top-7 h-2.5 w-2.5 rounded-full border border-primary bg-background group-hover:bg-primary transition-colors" />
                  <l.icon className="mt-1 shrink-0 text-primary" size={20} />
                  <div>
                    <div className="font-display text-xl font-semibold">{l.t}</div>
                    <div className="text-sm text-muted-foreground">{l.d}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
