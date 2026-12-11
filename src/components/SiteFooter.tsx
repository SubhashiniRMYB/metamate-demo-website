import Link from "next/link";
import { NAV_CHAPTERS } from "@/data/metamateContent";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-bg-secondary/70">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold tracking-tight text-text-primary">
              METAMATE
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-accent-primary">
              Your demo&apos;s best teammate.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-muted">
              Live browser walkthroughs paired with same-room human expertise.
            </p>
          </div>

          <div className="md:col-span-7">
            <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-text-muted">
              Chapters
            </h2>
            <nav
              aria-label="Footer chapter links"
              className="mt-4 grid gap-3 sm:grid-cols-2"
            >
              {NAV_CHAPTERS.map((chapter) => (
                <Link
                  key={chapter.href}
                  href={chapter.href}
                  className="group flex min-h-12 flex-col justify-center rounded-xl border border-white/10 bg-bg-primary/60 px-4 py-3 transition-colors duration-200 hover:border-accent-primary/50 hover:bg-bg-elevated"
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                    <span className="font-mono text-xs text-accent-primary tabular-nums">
                      {chapter.number}.
                    </span>
                    <span>{chapter.label}</span>
                    <span
                      aria-hidden="true"
                      className="ml-auto text-text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent-secondary"
                    >
                      →
                    </span>
                  </span>
                  <span className="mt-1 text-xs text-text-muted">
                    {chapter.subtitle}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Semantic web structure ready for live MetaMate walkthroughs.</p>
          <p className="font-mono">MetaMate · 01–04</p>
        </div>
      </div>
    </footer>
  );
}
