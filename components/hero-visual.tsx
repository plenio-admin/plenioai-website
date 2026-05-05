"use client";

import { motion, useReducedMotion } from "framer-motion";

const sources = [
  { id: "jira", label: "Work mgmt", x: 12, y: 22 },
  { id: "gh", label: "Engineering", x: 82, y: 18 },
  { id: "conf", label: "Knowledge", x: 18, y: 78 },
  { id: "fin", label: "Finance", x: 84, y: 76 },
];

export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative aspect-[4/3] w-full max-w-xl lg:max-w-none">
      <div className="absolute inset-0 rounded-2xl border border-border bg-elevated/80 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
        <div className="bg-grid-faint pointer-events-none absolute inset-0 rounded-2xl opacity-60" />
        <div className="bg-radial-accent pointer-events-none absolute inset-0 rounded-2xl" />

        <svg
          className="absolute inset-0 h-full w-full text-accent/35"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="45%" stopColor="currentColor" stopOpacity="0.5" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>

          {sources.map((s, i) => (
            <motion.line
              key={s.id}
              x1={s.x}
              y1={s.y}
              x2="50"
              y2="50"
              stroke="url(#lineGrad)"
              strokeWidth="0.35"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={reduce ? {} : { pathLength: 1, opacity: 1 }}
              transition={{
                duration: 1.1,
                delay: 0.15 + i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ))}

          <circle
            cx="50"
            cy="50"
            r="6.5"
            fill="var(--elevated-2)"
            stroke="currentColor"
            strokeWidth="0.4"
            className="text-accent/50"
          />
          <circle cx="50" cy="50" r="2.2" fill="currentColor" className="text-accent" />
        </svg>

        {sources.map((s) => (
          <div
            key={s.id}
            className="pointer-events-none absolute"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div className="rounded-md border border-border-strong bg-canvas/90 px-2 py-1 shadow-sm backdrop-blur-sm">
              <p className="font-mono text-[9px] font-medium uppercase tracking-wider text-text-subtle">
                {s.label}
              </p>
            </div>
          </div>
        ))}

        <div className="pointer-events-none absolute bottom-4 left-4 right-4 rounded-lg border border-border bg-canvas/70 px-3 py-2 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-auto sm:min-w-[200px]">
          <p className="font-mono text-[10px] text-text-subtle">Operational layer</p>
          <p className="text-[12px] font-medium tracking-tight text-text">
            Unified portfolio signal
          </p>
        </div>
      </div>
    </div>
  );
}
