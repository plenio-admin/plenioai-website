import { Reveal } from "@/components/reveal";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-text-subtle">
            Signature capabilities
          </p>
          <h2
            id="capabilities-heading"
            className="mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-[-0.025em] text-text sm:text-4xl"
          >
            Built for how large organizations actually govern work and capital.
          </h2>
        </Reveal>

        {/* Block 1 — full split */}
        <div className="mt-16 grid gap-10 border-t border-border pt-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h3 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
              Cross-system intelligence
            </h3>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-text-muted">
              Correlate issues, commits, documents, and ledger views without another
              data warehouse project. Plenio maps entities across tools so answers
              reflect the same program reality your teams operate in.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="relative overflow-hidden rounded-2xl border border-border bg-elevated/60 p-8">
              <div className="bg-grid-faint absolute inset-0 opacity-40" />
              <div className="relative font-mono text-[11px] text-text-subtle">
                <div className="flex flex-wrap gap-2">
                  {["Jira epic", "GL account", "Repo", "OKR", "Confluence"].map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border bg-canvas/90 px-2 py-1 text-[10px] uppercase tracking-wider text-text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex items-center gap-3 border-t border-border pt-6">
                  <div className="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-accent">
                    Resolved graph
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Block 2 — offset editorial */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <h3 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
                Risk archaeology
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
                Trace how a risk formed across time, teams, and systems — not just
                the latest status roll-up. Surface leading indicators before they
                become executive escalations.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
            <Reveal delay={0.05}>
              <div className="rounded-2xl border border-border bg-canvas p-6 sm:p-8">
                <ul className="space-y-4">
                  {[
                    { t: "Scope delta", s: "Confluence + Jira", d: "12d" },
                    { t: "Burn vs. burn-down", s: "Finance + delivery", d: "4d" },
                    { t: "Dependency chain", s: "Graph + work items", d: "1d" },
                  ].map((row) => (
                    <li
                      key={row.t}
                      className="flex items-center justify-between gap-4 border-b border-border pb-4 last:border-0 last:pb-0"
                    >
                      <div>
                        <p className="text-[14px] font-medium text-text">{row.t}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-text-subtle">{row.s}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-text-muted">
                        Δ {row.d}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Block 3 — asymmetric pair */}
        <div className="mt-20 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="h-full rounded-2xl border border-border bg-elevated/35 p-8 sm:p-10">
                <h3 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
                  Budget-to-output visibility
                </h3>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-text-muted">
                  Tie financial motion to engineering and delivery outcomes. See
                  where capital is meeting throughput — and where it is not — without
                  another quarterly reconciliation cycle.
                </p>
                <div className="mt-10 h-24 rounded-lg border border-border bg-gradient-to-t from-accent-dim to-transparent" />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-canvas p-8">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
                    Explainable answers
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
                    Every response carries citations to underlying records. Audit
                    trails and rationale that satisfy PMO, finance, and security
                    review — not a black box.
                  </p>
                </div>
                <p className="mt-8 font-mono text-[11px] leading-relaxed text-text-subtle">
                  Source: Jira PROG-204 · SAP cost center 440 · GitHub org/acme
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Block 4 — wide band */}
        <Reveal>
          <div className="mt-20 rounded-2xl border border-border bg-elevated/40 px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
                  Dependency discovery
                </h3>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-text-muted">
                  Map cross-program couplings that spreadsheets miss — shared
                  services, vendor lead times, and technical prerequisites — so
                  sequencing and mitigation stay grounded in reality.
                </p>
              </div>
              <div className="font-mono text-[10px] text-text-subtle">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-border px-2 py-1">Program A</span>
                  <span aria-hidden className="text-accent">
                    ──→
                  </span>
                  <span className="rounded border border-border px-2 py-1">Shared platform</span>
                  <span aria-hidden className="text-accent">
                    ──→
                  </span>
                  <span className="rounded border border-border px-2 py-1">Program B</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Block 5 — single statement */}
        <Reveal>
          <div className="mt-16 border-t border-border pt-16 text-center">
            <h3 className="mx-auto max-w-2xl text-2xl font-semibold tracking-[-0.02em] text-text sm:text-3xl">
              Executive-ready portfolio clarity — one frame for delivery, capital,
              risk, and knowledge.
            </h3>
            <p className="mx-auto mt-5 max-w-xl text-[15px] text-text-muted">
              Designed for steering forums where nuance matters and slides are not
              enough.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
