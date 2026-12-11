const NAV_ITEMS = [
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#top" className="text-base font-semibold tracking-tight">
            SiteTitle
          </a>
          <nav aria-label="Primary navigation" className="flex items-center gap-6 text-sm">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-foreground/70 transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        <section
          aria-labelledby="hero-heading"
          className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-6 py-24 sm:py-32"
        >
          <span className="rounded-full border border-foreground/15 px-3 py-1 font-mono text-xs text-foreground/70">
            Next.js + Tailwind CSS + Bun
          </span>
          <h1
            id="hero-heading"
            className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            Single-page website starter
          </h1>
          <p className="max-w-xl text-base leading-7 text-foreground/70 sm:text-lg">
            Base project initialized and ready. Replace these placeholder sections in{" "}
            <code className="rounded bg-foreground/10 px-1.5 py-0.5 font-mono text-sm">
              src/app/page.tsx
            </code>{" "}
            with your content.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#features"
              className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Explore Sections
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-full border border-foreground/15 px-6 text-sm font-medium transition-colors hover:bg-foreground/5"
            >
              Contact
            </a>
          </div>
        </section>

        <section
          id="features"
          aria-labelledby="features-heading"
          className="border-t border-foreground/10"
        >
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 id="features-heading" className="text-2xl font-semibold tracking-tight">
              Features
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "Bun Runtime",
                  description: "Fast dependency management and script execution via bun.",
                },
                {
                  title: "Next.js App Router",
                  description: "TypeScript-first structure ready for static or server rendering.",
                },
                {
                  title: "Tailwind CSS v4",
                  description: "Utility-first styling with CSS theme variables and smooth scroll.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-foreground/10 p-6"
                >
                  <h3 className="font-medium">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-foreground/70">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-t border-foreground/10"
        >
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 id="about-heading" className="text-2xl font-semibold tracking-tight">
              About
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-foreground/70">
              Use anchor-linked sections like this one to organize your single-page layout cleanly.
            </p>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border-t border-foreground/10"
        >
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 id="contact-heading" className="text-2xl font-semibold tracking-tight">
              Contact
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-foreground/70">
              Add your contact details, form, or call-to-action here.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-foreground/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8 text-sm text-foreground/60">
          <span>&copy; 2026 SiteTitle</span>
          <a href="#top" className="transition-colors hover:text-foreground">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
