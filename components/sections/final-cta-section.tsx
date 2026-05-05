import { Reveal } from "@/components/reveal";

export function FinalCtaSection() {
  return (
    <section
      id="demo"
      aria-labelledby="cta-heading"
      className="border-t border-border bg-elevated/35 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[720px] px-5 text-center sm:px-8">
        <Reveal>
          <h2
            id="cta-heading"
            className="text-balance text-3xl font-semibold tracking-[-0.03em] text-text sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            See your portfolio the way your organization actually operates.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-text-muted">
            Walk through a tailored demo with our team — architecture, governance,
            and the questions your PMO asks every week.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="mailto:hello@plenio.ai?subject=Plenio%20demo%20request"
              className="inline-flex h-11 min-w-[180px] items-center justify-center rounded-md bg-text px-8 text-[14px] font-medium text-canvas transition-[transform,background-color] hover:bg-text/90 active:scale-[0.99]"
            >
              Book a demo
            </a>
            <a
              id="early-access"
              href="mailto:hello@plenio.ai?subject=Early%20access%20request"
              className="inline-flex h-11 min-w-[180px] items-center justify-center rounded-md border border-border-strong px-8 text-[14px] font-medium text-text transition-[border-color,background-color] hover:border-accent/35 hover:bg-accent-dim"
            >
              Request early access
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
