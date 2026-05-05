"use client";

import { useEffect, useState } from "react";

const nav = [
  { href: "#problem", label: "Problem" },
  { href: "#product", label: "Product" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#audience", label: "Audience" },
  { href: "#why-now", label: "Why now" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-b border-border bg-canvas/85 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-6 px-5 sm:h-16 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="group flex items-center gap-2 text-[15px] font-medium tracking-tight text-text"
        >
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-border-strong bg-elevated text-[11px] font-semibold tracking-wide text-accent transition-colors group-hover:border-accent/40"
            aria-hidden
          >
            P
          </span>
          <span className="hidden sm:inline">Plenio</span>
        </a>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-[13px] font-medium text-text-muted transition-colors hover:bg-elevated hover:text-text"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#early-access"
            className="hidden text-[13px] font-medium text-text-muted transition-colors hover:text-text sm:inline"
          >
            Early access
          </a>
          <a
            href="#demo"
            className="inline-flex h-9 items-center justify-center rounded-md bg-text px-4 text-[13px] font-medium text-canvas transition-[transform,opacity,background-color] hover:bg-text/90 active:scale-[0.98] sm:h-9 sm:px-4"
          >
            Book a demo
          </a>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-elevated text-text md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`border-b border-border bg-canvas/95 backdrop-blur-md md:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 py-4 sm:px-8" aria-label="Mobile">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2.5 text-[14px] font-medium text-text-muted hover:bg-elevated hover:text-text"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#early-access"
            className="rounded-md px-3 py-2.5 text-[14px] font-medium text-text-muted hover:bg-elevated hover:text-text"
            onClick={() => setOpen(false)}
          >
            Early access
          </a>
        </nav>
      </div>
    </header>
  );
}
