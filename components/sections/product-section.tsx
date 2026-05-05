import { Reveal } from "@/components/reveal";

const questions = [
  "Which programs are over budget with delivery delays?",
  "Where are teams blocked across the portfolio?",
  "What risks are emerging across dependencies and scope?",
];

export function ProductSection() {
  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <Reveal>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-text-subtle">
              What Plenio does
            </p>
            <h2
              id="product-heading"
              className="mt-4 text-balance text-3xl font-semibold tracking-[-0.025em] text-text sm:text-4xl"
            >
              A conversational intelligence layer across delivery, finance, and
              knowledge.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-text-muted">
              Ask portfolio questions in plain language. Plenio reads the systems
              of record you already use — Jira, GitHub, Confluence, financial and
              OKR tools — and returns grounded, explainable answers with lineage to
              source data.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-border bg-elevated/50 p-1 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset]">
                <div className="rounded-[14px] bg-canvas p-5 sm:p-7">
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <span className="font-mono text-[11px] text-text-subtle">
                      Portfolio query
                    </span>
                    <span className="rounded-full border border-accent/25 bg-accent-dim px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                      Live context
                    </span>
                  </div>
                  <div className="mt-6 rounded-lg border border-border bg-elevated-2 px-4 py-3 font-mono text-[13px] text-text-muted">
                    <span className="text-accent">›</span> Show programs where burn
                    is ahead of plan but velocity is flat quarter over quarter.
                  </div>
                  <div className="mt-6 space-y-3">
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-text-subtle">
                      Example questions
                    </p>
                    <ul className="space-y-2">
                      {questions.map((q) => (
                        <li
                          key={q}
                          className="flex gap-3 rounded-lg border border-transparent px-3 py-2.5 text-[14px] leading-snug text-text-muted transition-[border-color,background-color] hover:border-border hover:bg-elevated/80"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="flex flex-1 flex-col justify-between rounded-2xl border border-border bg-elevated/40 p-6 sm:p-7">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-subtle">
                    Signal board
                  </p>
                  <p className="mt-3 text-[15px] font-medium leading-snug text-text">
                    Executive-ready portfolio clarity — budget, risk, velocity, and
                    dependencies in one operational frame.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {[
                    { label: "Budget vs. plan", tone: "At risk", pct: "+12%" },
                    { label: "Dependency load", tone: "Elevated", pct: "Q3" },
                    { label: "Delivery drift", tone: "Watch", pct: "2 prog." },
                    { label: "Blocker density", tone: "Stable", pct: "−4%" },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="rounded-lg border border-border bg-canvas/80 px-3 py-3"
                    >
                      <p className="font-mono text-[9px] uppercase tracking-wider text-text-subtle">
                        {c.label}
                      </p>
                      <p className="mt-2 text-[18px] font-semibold tabular-nums tracking-tight text-text">
                        {c.pct}
                      </p>
                      <p className="mt-1 text-[11px] text-text-muted">{c.tone}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
