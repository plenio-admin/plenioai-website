import { Reveal } from "@/components/reveal";

const points = [
  {
    title: "More tools, more fragmentation",
    body: "Every new system of record adds another reconciliation surface. The cost of manual assembly compounds faster than headcount can absorb.",
  },
  {
    title: "Execution visibility is non-negotiable",
    body: "Boards and regulators expect traceable decisions. Operating without a unified view of delivery, spend, and risk is no longer a sustainable posture.",
  },
  {
    title: "Decision speed is the new constraint",
    body: "AI-assisted analysis only matters when grounded in enterprise data with governance. The advantage goes to organizations that can query the portfolio, not rebuild it weekly.",
  },
];

export function WhyNowSection() {
  return (
    <section
      id="why-now"
      aria-labelledby="why-heading"
      className="py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-text-subtle">
            Why now
          </p>
          <h2
            id="why-heading"
            className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-[-0.025em] text-text sm:text-4xl"
          >
            The portfolio does not get simpler. Your interface to it must.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 border-t border-border pt-14 lg:grid-cols-3 lg:gap-10">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <article className="relative pl-5 before:absolute before:left-0 before:top-1 before:h-[calc(100%-4px)] before:w-px before:bg-accent/40">
                <h3 className="text-[16px] font-semibold tracking-tight text-text">{p.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-text-muted">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
