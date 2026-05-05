const columns = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "#product" },
      { label: "Capabilities", href: "#capabilities" },
      { label: "Security", href: "#top" },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "PMO & portfolio", href: "#audience" },
      { label: "Program delivery", href: "#audience" },
      { label: "Executive reporting", href: "#audience" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#top" },
      { label: "Careers", href: "#top" },
      { label: "Press", href: "#top" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Book a demo", href: "#demo" },
      { label: "hello@plenio.ai", href: "mailto:hello@plenio.ai" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-elevated/40">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <a href="#top" className="inline-flex items-center gap-2 text-[15px] font-medium text-text">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-strong bg-elevated-2 text-[12px] font-semibold text-accent">
                P
              </span>
              Plenio AI
            </a>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-text-muted">
              The intelligence layer for enterprise execution — portfolio clarity
              without the assembly tax.
            </p>
            <a
              href="https://www.linkedin.com/company/plenio"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-text-muted transition-colors hover:text-accent"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="Plenio on LinkedIn (placeholder URL)"
            >
              <svg
                aria-hidden
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-text-subtle"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-subtle">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[14px] text-text-muted transition-colors hover:text-text"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-8 text-[13px] text-text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Plenio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#top" className="transition-colors hover:text-text-muted">
              Privacy
            </a>
            <a href="#top" className="transition-colors hover:text-text-muted">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
