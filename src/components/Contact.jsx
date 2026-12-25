import LinkButtons from "./LinkButtons.jsx";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div className="absolute bottom-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
            <span>04</span>
            <span className="h-px w-10 bg-primary/50" />
            <span>Contact</span>
          </div>
          <h2 className="font-display mt-6 max-w-4xl text-5xl md:text-8xl font-extrabold leading-[0.95] tracking-tight">
            Have an idea in mind? <span className="text-primary">Let's build it.</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">
            Open to full-time roles and freelance work. The best way to see how I think is through
            my code.
          </p>
          <div className="mt-10">
            <LinkButtons size="lg" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
