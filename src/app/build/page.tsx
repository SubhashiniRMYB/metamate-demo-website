import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChapterPagination, PageSectionIndex } from "@/components/ChapterNav";
import { EngineeringChallenges } from "@/components/EngineeringChallenges";
import { StatusBadge } from "@/components/StatusBadge";
import {
  BUILD_TIERS,
  FEATURE_TO_ENGINEERING_MAP,
  NAV_CHAPTERS,
  WHATS_NEXT_ITEMS,
} from "@/data/metamateContent";

export const metadata: Metadata = {
  title: "04. The Build — Engineering, Experiments and What's Next",
  description:
    "Feature-to-engineering map, seven real-world challenges, implemented vs. experimental vs. planned modules, and next priorities for MetaMate.",
};

const BUILD_SECTIONS = [
  { id: "concept-to-engineering", label: "Concept" },
  { id: "feature-mapping", label: "Feature Map" },
  { id: "engineering-challenges", label: "Challenges" },
  { id: "what-we-built", label: "What We Built" },
  { id: "whats-next", label: "What's Next" },
  { id: "final-message", label: "Final Message" },
];

export default function BuildPage() {
  return (
    <>
      <PageSectionIndex
        chapterNumber="04"
        chapterTitle="The Build"
        sections={BUILD_SECTIONS}
      />

      {/* Section 1: Concept to Engineering */}
      <section
        id="concept-to-engineering"
        aria-labelledby="build-hero-heading"
        className="bg-editorial-grid border-b border-white/10 py-18 sm:py-22"
      >
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
            04 · THE BUILD — ENGINEERING AND IMPLEMENTATION
          </p>
          <h1
            id="build-hero-heading"
            className="text-editorial-hero mt-4 max-w-4xl text-text-primary"
          >
            From Whiteboard Notes to Running Code.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-muted">
            We decomposed MetaMate into concrete voice, browser, video, and
            scheduling layers—measuring every claim against running code.
          </p>
        </div>
      </section>

      {/* Section 2: Feature-to-Engineering Mapping */}
      <section
        id="feature-mapping"
        aria-labelledby="mapping-heading"
        className="border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
              Section 02 · Feature Mapping
            </p>
            <h2
              id="mapping-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Product Capabilities Mapped to Code
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-bg-secondary">
            <div className="divide-y divide-white/10">
              {FEATURE_TO_ENGINEERING_MAP.map((row) => (
                <div
                  key={row.feature}
                  className="grid gap-3 p-5 sm:grid-cols-12 sm:items-center sm:px-6"
                >
                  <div className="sm:col-span-3">
                    <p className="font-display text-base font-bold text-text-primary">
                      {row.feature}
                    </p>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="text-sm text-text-muted">{row.engineering}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <code className="font-mono text-xs text-accent-secondary">
                      {row.module}
                    </code>
                  </div>
                  <div className="sm:col-span-2 sm:text-right">
                    <StatusBadge status={row.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Real-World Challenges */}
      <section
        id="engineering-challenges"
        aria-labelledby="challenges-heading"
        className="border-b border-white/10 bg-bg-secondary/40 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
              Section 03 · Engineering Challenges
            </p>
            <h2
              id="challenges-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Seven Engineering Hurdles &amp; Trade-Offs
            </h2>
          </div>

          <EngineeringChallenges />
        </div>
      </section>

      {/* Section 4: What We Have Built */}
      <section
        id="what-we-built"
        aria-labelledby="built-heading"
        className="border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
              Section 04 · Implementation Status
            </p>
            <h2
              id="built-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Working vs. Experimental vs. Planned
            </h2>
          </div>

          <div className="mb-10 flex flex-col gap-5 rounded-2xl border border-white/10 bg-bg-secondary p-6 sm:flex-row sm:items-center">
            <Image
              src="/brand/chaos-logo.jpg"
              alt="CHAOS.EXE — Turning Chaos into Code"
              width={112}
              height={112}
              className="h-24 w-24 shrink-0 rounded-2xl border border-white/15 object-cover"
            />
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
                CHAOS.EXE Engineering
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-text-primary">
                Turning Chaos Into Code
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-text-muted">
                Every MetaMate module is audited honestly below—separating what runs
                in production today from experimental and planned capabilities.
              </p>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <article className="rounded-2xl border border-emerald-400/30 bg-bg-secondary p-6">
              <StatusBadge status="implemented" />
              <h3 className="mt-4 font-display text-xl font-bold text-text-primary">
                1. Implemented &amp; Working
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-text-primary/90">
                {BUILD_TIERS.implemented.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-accent-secondary/35 bg-bg-secondary p-6">
              <StatusBadge status="experimental" />
              <h3 className="mt-4 font-display text-xl font-bold text-text-primary">
                2. Partial / Experimental
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-text-primary/90">
                {BUILD_TIERS.experimental.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-accent-primary/35 bg-bg-secondary p-6">
              <StatusBadge status="planned" />
              <h3 className="mt-4 font-display text-xl font-bold text-text-primary">
                3. Planned / Future Scope
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-text-muted">
                {BUILD_TIERS.planned.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Section 5: What's Next? */}
      <section
        id="whats-next"
        aria-labelledby="next-heading"
        className="border-b border-white/10 bg-bg-secondary/40 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
              Section 05 · What&apos;s Next?
            </p>
            <h2
              id="next-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Seven Priorities Ahead
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {WHATS_NEXT_ITEMS.map((item, idx) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-bg-secondary p-5"
              >
                <span className="font-mono text-xs font-semibold text-accent-secondary tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Final Message */}
      <section
        id="final-message"
        aria-labelledby="final-heading"
        className="py-20"
      >
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
            Section 06 · Final Message
          </p>
          <h2
            id="final-heading"
            className="text-editorial-lg mt-4 text-text-primary"
          >
            We started on a whiteboard. We scraped and dissected existing
            workflows. We challenged solo-bot assumptions. And we shipped the
            working foundation of MetaMate.
          </h2>
          <p className="mt-6 font-display text-xl font-bold text-accent-primary sm:text-2xl">
            Not just an AI that demonstrates a product. An AI that knows when the
            conversation needs a human.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-primary px-7 py-3 text-sm font-bold text-bg-primary transition-opacity hover:opacity-90"
            >
              <span>Back to 01. Home</span>
            </Link>
            <Link
              href="/solution"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 bg-bg-secondary px-7 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent-secondary/50"
            >
              <span>Review 03. The Solution</span>
            </Link>
          </div>
        </div>
      </section>

      <ChapterPagination prev={NAV_CHAPTERS[2]} />
    </>
  );
}
