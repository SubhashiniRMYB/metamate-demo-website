import Link from "next/link";
import type { NavChapter } from "@/data/metamateContent";

export type SectionAnchor = {
  id: string;
  label: string;
};

export function PageSectionIndex({
  chapterNumber,
  chapterTitle,
  sections,
}: {
  chapterNumber: string;
  chapterTitle: string;
  sections: SectionAnchor[];
}) {
  return (
    <nav
      aria-label={`${chapterTitle} section index`}
      className="border-b border-white/10 bg-bg-secondary/60"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-6 py-3">
        <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">
          {chapterNumber} · On this page
        </span>
        <span aria-hidden="true" className="text-white/20">
          /
        </span>
        <ul className="flex flex-wrap items-center gap-2">
          {sections.map((sec) => (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                className="inline-flex min-h-9 items-center rounded-lg border border-white/10 bg-bg-primary/60 px-3 py-1.5 text-xs font-medium text-text-muted transition-colors hover:border-accent-secondary/50 hover:text-text-primary"
              >
                {sec.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export function ChapterPagination({
  prev,
  next,
}: {
  prev?: NavChapter;
  next?: NavChapter;
}) {
  return (
    <section
      aria-label="Chapter progression"
      className="border-t border-white/10 bg-bg-primary py-16"
    >
      <div className="mx-auto grid max-w-6xl gap-4 px-6 sm:grid-cols-2">
        {prev ? (
          <Link
            href={prev.href}
            className="group flex min-h-24 flex-col justify-center rounded-2xl border border-white/10 bg-bg-secondary p-6 transition-colors duration-200 hover:border-accent-secondary/50 hover:bg-bg-elevated"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
              ← Previous Chapter
            </span>
            <span className="mt-2 font-display text-lg font-bold text-text-primary">
              {prev.number}. {prev.label}
            </span>
            <span className="mt-1 text-sm text-text-muted">{prev.subtitle}</span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link
            href={next.href}
            className="group flex min-h-24 flex-col justify-center rounded-2xl border border-accent-primary/35 bg-bg-secondary p-6 text-left transition-colors duration-200 hover:border-accent-primary hover:bg-bg-elevated sm:text-right"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">
              Next Chapter →
            </span>
            <span className="mt-2 font-display text-lg font-bold text-text-primary">
              {next.number}. {next.label}
            </span>
            <span className="mt-1 text-sm text-text-muted">{next.subtitle}</span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>
    </section>
  );
}
