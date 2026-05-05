import { Reveal } from "@/components/reveal";

const silos = [
  { name: "Delivery", sub: "Work & issues" },
  { name: "Engineering", sub: "Repos & CI" },
  { name: "Knowledge", sub: "Docs & wikis" },
  { name: "Finance", sub: "Actuals & forecast" },
];

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="border-t border-border bg-elevated/30 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-text-subtle">
                The problem
              </p>
              <h2
                id="problem-heading"
                className="mt-4 text-balance text-3xl font-semibold tracking-[-0.025em] text-text sm:text-4xl"
              >
                Decisions are still made on stale, manually assembled views.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-text-muted">
                Critical signals sit in disconnected tools. PMOs reconcile exports.
                Risks surface late. Budget and delivery drift out of sync — and
                leadership lacks a real-time picture of dependencies, burn, and
                execution health.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.06}>
              <div className="relative rounded-2xl border border-border bg-canvas p-6 sm:p-8">
                <div className="bg-grid-faint absolute inset-0 rounded-2xl opacity-50" />
                <div className="relative">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-subtle">
                    Current state
                  </p>
                  <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b border-dashed border-border pb-8">
                    {silos.map((s, i) => (
                      <div
                        key={s.name}
                        className="flex min-w-[100px] flex-1 flex-col gap-2 border-l border-border pl-4 first:border-l-0 first:pl-0 sm:min-w-0"
                      >
                        <span className="text-[13px] font-medium text-text">{s.name}</span>
                        <span className="font-mono text-[11px] text-text-subtle">{s.sub}</span>
                        {i < silos.length - 1 && (
                          <span
                            className="mt-3 hidden h-px w-full bg-gradient-to-r from-border to-transparent sm:block"
                            aria-hidden
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    {[
                      { k: "Reporting", v: "Manual, recurring" },
                      { k: "Risk signal", v: "Fragmented" },
                      { k: "Decision speed", v: "Constrained" },
                    ].map((row) => (
                      <div
                        key={row.k}
                        className="rounded-lg border border-border bg-elevated/60 px-4 py-3"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-wider text-text-subtle">
                          {row.k}
                        </p>
                        <p className="mt-1 text-[14px] font-medium text-text-muted">{row.v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
