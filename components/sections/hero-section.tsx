import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
    >
      <div className="bg-radial-accent pointer-events-none absolute inset-0" />
      <div className="bg-grid-faint pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Enterprise portfolio intelligence
            </p>
            <h1
              id="hero-heading"
              className="mt-5 text-balance text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.03em] text-text sm:text-5xl lg:text-[3.25rem]"
            >
              One truth layer for how the portfolio actually runs.
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-[17px] leading-relaxed text-text-muted sm:text-lg">
              Plenio unifies delivery, financial, and knowledge signals across your
              systems into a single conversational layer — so leaders decide from
              live intelligence, not stitched spreadsheets.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#demo"
                className="inline-flex h-11 items-center justify-center rounded-md bg-text px-6 text-[14px] font-medium text-canvas transition-[transform,background-color] hover:bg-text/90 active:scale-[0.99]"
              >
                Book a demo
              </a>
              <a
                href="#early-access"
                className="inline-flex h-11 items-center justify-center rounded-md border border-border-strong bg-transparent px-6 text-[14px] font-medium text-text transition-[border-color,background-color] hover:border-accent/35 hover:bg-accent-dim"
              >
                Request early access
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:justify-self-end">
          <Reveal delay={0.08}>
            <HeroVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
