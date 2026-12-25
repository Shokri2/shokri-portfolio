import Reveal from "./Reveal.jsx";

export default function SectionHead({ index, kicker, title }) {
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
