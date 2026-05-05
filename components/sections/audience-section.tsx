import { Reveal } from "@/components/reveal";

const audiences = [
  {
    title: "PMO leaders",
    body: "Replace report factories with interrogable portfolio intelligence. Standardize how health, risk, and dependencies are read across programs.",
  },
  {
    title: "Executives",
    body: "CIO, CTO, COO, and finance-adjacent leaders get a live execution picture — where capital meets delivery, and where drift demands intervention.",
  },
  {
    title: "Program directors",
    body: "See cross-team blockers, commitments, and financial pressure in one place. Spend steering time on decisions, not slide assembly.",
  },
  {
    title: "Engineering & delivery leaders",
    body: "Ground technical reality in portfolio context. Connect velocity, quality signals, and dependency graphs to program outcomes.",
  },
];

export function AudienceSection() {
  return (
    <section
      id="audience"
      aria-labelledby="audience-heading"
      className="border-t border-border bg-elevated/25 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-text-subtle">
            Who it&apos;s for
          </p>
          <h2
            id="audience-heading"
            className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-[-0.025em] text-text sm:text-4xl"
          >
            Built for the people accountable for outcomes — not just activity.
          </h2>
        </Reveal>

        <div className="mt-14 divide-y divide-border border-t border-border">
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.04}>
              <div className="grid gap-6 py-10 sm:grid-cols-12 sm:gap-8 sm:py-12">
                <div className="sm:col-span-4">
                  <h3 className="text-lg font-semibold tracking-tight text-text">{a.title}</h3>
                </div>
                <p className="text-[15px] leading-relaxed text-text-muted sm:col-span-8 sm:max-w-2xl">
                  {a.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
