export default function ProjectVisual({ p, index }) {
  const lanes = [
    { label: "model", items: p.ai ?? [] },
    { label: "client", items: p.frontend ?? [] },
    { label: "server", items: p.backend },
  ].filter((l) => l.items.length);
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden p-6 md:p-8">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="relative flex items-center justify-between font-mono text-[11px] text-muted-foreground">
        <span className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-border" />
          <i className="h-2.5 w-2.5 rounded-full bg-border" />
          <i className="h-2.5 w-2.5 rounded-full bg-primary/70" />
        </span>
        <span>{p.repo.split("/").pop()}</span>
      </div>
      <div className="relative font-display text-[7rem] md:text-[9rem] font-extrabold leading-none tracking-tighter text-primary/10 select-none">
        0{index + 1}
      </div>
      <div className="relative space-y-4">
        {lanes.map((l) => (
          <div key={l.label}>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              {l.label}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {l.items.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border bg-background/70 px-2 py-1 font-mono text-[11px]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
