import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowDown, Menu, X, Mail, FileText, MapPin, Github, Linkedin, Check, Database, Server, Layout, Bot, Lock } from "lucide-react";
import { profile, featuredProjects, earlyWork, skills, type Project } from "@/data/profile";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({ index, kicker, title }: { index: string; kicker: string; title: ReactNode }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
        <span>{index}</span>
        <span className="h-px w-10 bg-primary/50" />
        <span>{kicker}</span>
      </div>
      <h2 className="font-display mt-4 text-4xl md:text-6xl font-bold tracking-tight">{title}</h2>
    </Reveal>
  );
}

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-background/80 backdrop-blur-xl border-b border-border" : "border-b border-transparent"}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#home" data-testid="link-logo" className="font-display text-lg font-bold tracking-tight">
          <span className="text-primary">Shokri</span> Samara
        </a>
        <ul className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} data-testid={`link-nav-${n.id}`} className={`relative px-4 py-2 text-sm transition-colors ${active === n.id ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                {n.label}
                {active === n.id && <motion.span layoutId="nav-dot" className="absolute left-1/2 -bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />}
              </a>
            </li>
          ))}
        </ul>
        <button className="md:hidden p-2 -mr-2" onClick={() => setOpen(!open)} aria-label="Toggle menu" data-testid="button-menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden overflow-hidden px-5">
            {NAV.map((n, i) => (
              <motion.li key={n.id} initial={{ x: -12, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} data-testid={`link-mobile-${n.id}`} className={`flex items-center justify-between border-b border-border py-4 font-display text-2xl ${active === n.id ? "text-primary" : ""}`}>
                  {n.label}
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                </a>
              </motion.li>
            ))}
            <li className="h-4" />
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

const CODE = `import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
const app = express();
app.use(helmet());
app.use("/api/auth", rateLimit({ max: 20 }));
router.post("/appointments", protect, async (req, res) => {
  const slot = await Shift.findAvailable(req.body);
  const appt = await Appointment.create({ ...slot });
  res.status(201).json(appt);
});
export function useCart() {
  return useContext(CartContext);
}
const token = jwt.sign({ id, role }, SECRET);
res.cookie("token", token, { httpOnly: true });
await pgm.createTable("orders", { id: "id" });
const schema = Joi.object({ email: Joi.string().email() });
<Route path="/admin" element={<Protected role="admin" />} />`;

function Portrait() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative mx-auto aspect-square w-[280px] sm:w-[360px] lg:w-[420px]">
      <svg className="spin-slow absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]" viewBox="0 0 200 200">
        <defs><path id="c" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" /></defs>
        <text className="fill-primary/60 font-mono" fontSize="6.4" letterSpacing="2.2">
          <textPath href="#c">REACT · NODE.JS · EXPRESS · POSTGRESQL · MONGODB · AI AGENTS · TTS · ASR · </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 overflow-hidden rounded-full border border-primary/30 bg-card">
        <div className="absolute inset-0 overflow-hidden opacity-50">
          <pre className="code-scroll whitespace-pre p-6 font-mono text-[10px] leading-[1.7] text-primary/70">{CODE + "\n" + CODE}</pre>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,transparent_20%,hsl(224_45%_5%/0.85)_75%)]" />
        {!failed ? (
          <img
            src={`${import.meta.env.BASE_URL}${profile.photo}`}
            alt={profile.name}
            onError={() => setFailed(true)}
            className="absolute inset-[6%] h-[88%] w-[88%] rounded-full object-cover ring-1 ring-primary/40"
            data-testid="img-portrait"
          />
        ) : (
          <div className="absolute inset-[14%] flex items-center justify-center rounded-full border border-primary/40 bg-background/70 backdrop-blur-sm" data-testid="img-monogram">
            <span className="font-display text-[5.5rem] sm:text-[7rem] font-extrabold tracking-tighter text-primary">{profile.initials}</span>
            <span className="absolute bottom-[18%] font-mono text-[10px] tracking-[0.3em] text-muted-foreground">FULL&nbsp;STACK&nbsp;·&nbsp;AI</span>
          </div>
        )}
      </div>
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, ease }} className="absolute -right-2 bottom-8 flex items-center gap-2 rounded-full border border-border bg-card/90 px-4 py-2 font-mono text-xs backdrop-blur">
        <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" /><span className="h-2 w-2 rounded-full bg-primary" /></span>
        Open to work
      </motion.div>
    </div>
  );
}

function LinkButtons({ size = "md" }: { size?: "md" | "lg" }) {
  const { github, linkedin, email, cv } = profile.links;
  const items = [
    { href: github, label: "GitHub", icon: Github, id: "github" },
    { href: linkedin, label: "LinkedIn", icon: Linkedin, id: "linkedin" },
    { href: email ? `mailto:${email}` : "", label: "Email", icon: Mail, id: "email" },
    { href: cv, label: "CV", icon: FileText, id: "cv" },
  ].filter((i) => i.href);
  return (
    <div className="flex flex-wrap gap-3">
      {items.map(({ href, label, icon: Icon, id }) => (
        <a key={id} href={href} target="_blank" rel="noreferrer" data-testid={`link-${id}-${size}`} className={`group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 text-sm transition hover:border-primary hover:text-primary ${size === "lg" ? "px-6 py-3.5 text-base" : "px-4 py-2"}`}>
          <Icon size={size === "lg" ? 18 : 16} /> {label}
          <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      ))}
    </div>
  );
}

function Hero() {
  const words = ["full stack"];
  return (
    <section id="home" className="relative min-h-[100dvh] overflow-hidden pt-28 pb-16 flex items-center">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-6xl w-full items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="text-primary">~/shokri</span><span>$ whoami</span><span className="caret text-primary">_</span>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-6 text-lg text-muted-foreground">Hi, I'm {profile.name}</motion.p>
          <h1 className="font-display mt-3 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl font-extrabold tracking-tight">
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7, ease }} className="block">I build</motion.span>
            <span className="block">
              {words.map((w, i) => (
                <motion.span key={w} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 + i * 0.1, duration: 0.7, ease }} className="mr-[0.25em] inline-block text-primary">{w}</motion.span>
              ))}
            </span>
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.7, ease }} className="block text-foreground/90">web apps</motion.span>
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.7, ease }} className="block text-foreground/60">and AI agents.</motion.span>
          </h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, ease }}>
            <p className="mt-7 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground">
              <span className="text-foreground font-medium">{profile.title} | {profile.stack}.</span> {profile.tagline}
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-muted-foreground"><MapPin size={14} className="text-primary" /> Based in {profile.location}</div>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" data-testid="button-view-projects" className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:brightness-110">
                View projects <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
              </a>
              <LinkButtons />
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 1, ease }}>
          <Portrait />
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const layers = [
    { icon: Layout, t: "Interface", d: "React, routing, state and responsive UI" },
    { icon: Server, t: "API", d: "Express REST APIs, auth, validation, security" },
    { icon: Database, t: "Data", d: "PostgreSQL and MongoDB schemas and migrations" },
    { icon: Bot, t: "AI", d: "AI agents and speech models: TTS and ASR" },
  ];
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead index="01" kicker="About" title={<>Every layer, <span className="text-primary">plus AI.</span></>} />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {profile.bio.map((p, i) => <Reveal key={i} delay={i * 0.1}><p>{p}</p></Reveal>)}
          </div>
          <div className="relative">
            {layers.map((l, i) => (
              <Reveal key={l.t} delay={0.1 + i * 0.12}>
                <div className="group relative flex gap-4 border-l border-border py-5 pl-6 transition-colors hover:border-primary" style={{ marginLeft: i * 18 }}>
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

function ProjectVisual({ p, index }: { p: Project; index: number }) {
  if (p.image) {
    return <img src={`${import.meta.env.BASE_URL}${p.image}`} alt={p.name} className="h-full w-full object-cover" />;
  }
  const lanes = [
    { label: "model", items: p.ai ?? [] },
    { label: "client", items: p.frontend ?? [] },
    { label: "server", items: p.backend },
  ].filter((l) => l.items.length);
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden p-6 md:p-8">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="relative flex items-center justify-between font-mono text-[11px] text-muted-foreground">
        <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-border" /><i className="h-2.5 w-2.5 rounded-full bg-border" /><i className="h-2.5 w-2.5 rounded-full bg-primary/70" /></span>
        <span>{p.repo.split("/").pop()}</span>
      </div>
      <div className="relative font-display text-[7rem] md:text-[9rem] font-extrabold leading-none tracking-tighter text-primary/10 select-none">0{index + 1}</div>
      <div className="relative space-y-4">
        {lanes.map((l) => (
          <div key={l.label}>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{l.label}</div>
            <div className="flex flex-wrap gap-1.5">
              {l.items.map((t) => <span key={t} className="rounded-md border border-border bg-background/70 px-2 py-1 font-mono text-[11px]">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead index="02" kicker="Selected work" title={<>Case studies, <span className="text-primary">shipped end to end.</span></>} />
        <div className="space-y-10">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug}>
              <article data-testid={`card-project-${p.slug}`} className="group grid overflow-hidden rounded-2xl border border-border bg-card/60 transition-colors hover:border-primary/50 md:grid-cols-2">
                <div className={`min-h-[300px] border-b md:border-b-0 border-border bg-background/40 ${i % 2 ? "md:order-2 md:border-l" : "md:border-r"}`}>
                  <ProjectVisual p={p} index={i} />
                </div>
                <div className="flex flex-col p-6 md:p-10">
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{p.kind}</div>
                  <h3 className="font-display mt-3 text-3xl md:text-4xl font-bold tracking-tight">{p.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{p.summary}</p>
                  <ul className="mt-6 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-primary" />{f}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3 pt-2">
                    {p.private ? (
                      <span data-testid={`badge-private-${p.slug}`} className="inline-flex items-center gap-2 rounded-full border border-dashed border-border px-5 py-2.5 font-mono text-xs text-muted-foreground">
                        <Lock size={14} /> Private repository
                      </span>
                    ) : (
                      <a href={p.repo} target="_blank" rel="noreferrer" data-testid={`link-repo-${p.slug}`} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition hover:border-primary hover:text-primary">
                        <Github size={16} /> Source code <ArrowUpRight size={14} />
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" data-testid={`link-demo-${p.slug}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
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
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Where it started</div>
            <h3 className="font-display mt-2 text-2xl md:text-3xl font-bold">Early work</h3>
          </div>
        </Reveal>
        <div className="divide-y divide-border border-y border-border">
          {earlyWork.map((w, i) => (
            <Reveal key={w.name} delay={i * 0.08}>
              <div data-testid={`row-early-${i}`} className="group grid gap-3 py-6 md:grid-cols-[60px_1fr_auto] md:items-center transition-colors hover:bg-card/40 md:px-4">
                <span className="font-mono text-xs text-muted-foreground">/{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div className="font-display text-xl font-semibold group-hover:text-primary transition-colors">{w.name}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{w.summary}</p>
                  <div className="mt-2 flex gap-2 font-mono text-[11px] text-muted-foreground">{w.tech.join(" / ")}</div>
                </div>
                <div className="flex gap-4 text-sm">
                  {w.demo && <a href={w.demo} target="_blank" rel="noreferrer" data-testid={`link-early-demo-${i}`} className="inline-flex items-center gap-1 text-primary hover:underline">Demo <ArrowUpRight size={14} /></a>}
                  <a href={w.repo} target="_blank" rel="noreferrer" data-testid={`link-early-repo-${i}`} className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">Code <ArrowUpRight size={14} /></a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead index="03" kicker="Toolkit" title={<>What I <span className="text-primary">work with.</span></>} />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.08} className={`bg-background ${skills.length % 2 && i === skills.length - 1 ? "md:col-span-2" : ""}`}>
              <div className="h-full p-7 md:p-9">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-2xl font-semibold">{s.group}</h3>
                  <span className="font-mono text-xs text-muted-foreground">{String(s.items.length).padStart(2, "0")}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.items.map((t) => (
                    <span key={t} className="rounded-full border border-border px-3.5 py-1.5 text-sm transition hover:-translate-y-0.5 hover:border-primary hover:text-primary">{t}</span>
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

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div className="absolute bottom-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary"><span>04</span><span className="h-px w-10 bg-primary/50" /><span>Contact</span></div>
          <h2 className="font-display mt-6 max-w-4xl text-5xl md:text-8xl font-extrabold leading-[0.95] tracking-tight">
            Have an idea in mind? <span className="text-primary">Let's build it.</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">Open to full-time roles and freelance work. The best way to see how I think is through my code.</p>
          <div className="mt-10"><LinkButtons size="lg" /></div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-[100dvh]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-xs text-muted-foreground md:flex-row md:justify-between md:px-8">
          <span>{profile.name} · {profile.title}</span>
          <span>Built with React · {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
