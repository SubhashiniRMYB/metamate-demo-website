import type { Metadata } from "next";
import Link from "next/link";
import { ChapterPagination, PageSectionIndex } from "@/components/ChapterNav";
import { ProductSnapshotsGallery } from "@/components/ProductSnapshotsGallery";
import { ThoughtTimeline } from "@/components/ThoughtTimeline";
import { NAV_CHAPTERS } from "@/data/metamateContent";

export const metadata: Metadata = {
  title: "01. Home — Brainstorm & Core Thesis",
  description:
    "We didn't start with code. We started with a whiteboard brainstorm—dissecting why live product demos stall and engineering MetaMate.",
};

const HOME_SECTIONS = [
  { id: "hero", label: "Core Thesis" },
  { id: "root-friction", label: "Root Friction" },
  { id: "thought-process", label: "7-Step Teardown" },
  { id: "market-teardown", label: "Market Teardown" },
  { id: "introducing-metamate", label: "MetaMate" },
  { id: "product-snapshots", label: "Snapshots" },
  { id: "closing", label: "Closing" },
];

export default function HomePage() {
  return (
    <>
      <PageSectionIndex
        chapterNumber="01"
        chapterTitle="Home"
        sections={HOME_SECTIONS}
      />

      {/* Section 1: Hero */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="bg-editorial-grid relative border-b border-white/10"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-22">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-accent-primary/35 bg-bg-secondary px-4 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent-primary"
              />
              <span className="font-mono text-xs font-medium tracking-wide text-text-primary">
                01 · BRAINSTORM &amp; CORE THESIS
              </span>
            </div>

            <h1 id="hero-heading" className="text-editorial-hero text-text-primary">
              We Didn&apos;t Start With Code. We Started With a Whiteboard
              Brainstorm.
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-text-muted">
              Before touching a single file, we tore down why live product demos
              stall, mapped who hits that wall, and stress-tested what already
              exists.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/investigation"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-primary px-7 py-3 text-sm font-bold text-bg-primary transition-opacity duration-200 hover:opacity-90"
              >
                <span>Explore Market Teardown</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/solution"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 bg-bg-secondary px-7 py-3 text-sm font-semibold text-text-primary transition-colors duration-200 hover:border-accent-secondary/60 hover:bg-bg-elevated"
              >
                <span>Discover MetaMate</span>
              </Link>
            </div>
          </div>

          {/* 4-Chapter Map */}
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {NAV_CHAPTERS.map((chapter) => (
              <Link
                key={chapter.href}
                href={chapter.href}
                className="rounded-2xl border border-white/10 bg-bg-secondary/90 p-5 transition-colors hover:border-accent-primary/45 hover:bg-bg-elevated"
              >
                <p className="font-mono text-xs font-semibold text-accent-primary tabular-nums">
                  {chapter.number}
                </p>
                <p className="mt-1 font-display text-base font-bold text-text-primary">
                  {chapter.label}
                </p>
                <p className="mt-1 text-xs text-text-muted">
                  {chapter.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Root Friction */}
      <section
        id="root-friction"
        aria-labelledby="root-friction-heading"
        className="border-b border-white/10 bg-bg-secondary/40 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
                Section 02 · Root Friction
              </p>
              <h2
                id="root-friction-heading"
                className="text-editorial-xl mt-3 text-text-primary"
              >
                Software demos still stall behind multi-day calendar queues.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-prose text-base leading-relaxed text-text-muted sm:text-lg">
                We scrapped feature wishlists and dissected the raw bottleneck
                first: who gets blocked daily, and why waiting days for a live
                walkthrough kills buyer momentum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our 7-Step Teardown */}
      <section
        id="thought-process"
        aria-labelledby="thought-process-heading"
        className="border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
              Section 03 · Field Process
            </p>
            <h2
              id="thought-process-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Seven steps from raw brainstorm to shipped modules.
            </h2>
          </div>

          <ThoughtTimeline />
        </div>
      </section>

      {/* Section 4: Market Teardown */}
      <section
        id="market-teardown"
        aria-labelledby="market-teardown-heading"
        className="border-b border-white/10 bg-bg-secondary py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-white/10 bg-bg-primary/70 p-8 sm:p-12">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
              Section 04 · Market Teardown
            </p>
            <h2
              id="market-teardown-heading"
              className="text-editorial-lg mt-3 max-w-4xl text-text-primary"
            >
              AI demo tools already exist—so where do solo bots hit a wall?
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted">
              We scraped and compared active AI demo platforms to trace how they
              run live calls—and spotted where automated scripts stall without
              human backup.
            </p>
            <div className="mt-7">
              <Link
                href="/investigation#market-solutions"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-accent-secondary/40 bg-accent-secondary/10 px-6 py-3 text-sm font-semibold text-accent-secondary transition-colors hover:bg-accent-secondary hover:text-bg-primary"
              >
                <span>See Market Audit</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Introducing MetaMate */}
      <section
        id="introducing-metamate"
        aria-labelledby="introducing-heading"
        className="border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
                Section 05 · Introducing MetaMate
              </p>
              <h2
                id="introducing-heading"
                className="text-editorial-xl text-text-primary"
              >
                An AI Demo Agent That Knows When to Bring a Human In.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
                MetaMate tours live software in browser video calls, handles
                spoken voice prompts, and brings the right specialist into the
                room when nuance matters.
              </p>
              <p className="font-display text-xl font-bold text-accent-secondary">
                &ldquo;Your demo&apos;s best teammate.&rdquo;
              </p>
              <div className="pt-2">
                <Link
                  href="/solution"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-primary px-7 py-3 text-sm font-bold text-bg-primary transition-opacity hover:opacity-90"
                >
                  <span>Explore Our Solution</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-bg-secondary p-6 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
                Live Call Trio
              </p>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-white/10 bg-bg-primary p-4">
                  <p className="font-mono text-xs text-accent-secondary">
                    01 · PROSPECT
                  </p>
                  <p className="mt-1 text-sm font-semibold text-text-primary">
                    Joins browser call &amp; speaks freely mid-tour
                  </p>
                </div>
                <div className="rounded-xl border border-accent-primary/40 bg-bg-elevated p-4">
                  <p className="font-mono text-xs text-accent-primary">
                    02 · METAMATE
                  </p>
                  <p className="mt-1 text-sm font-semibold text-text-primary">
                    Drives live Chromium &amp; narrates each screen
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-400/30 bg-bg-primary p-4">
                  <p className="font-mono text-xs text-emerald-300">
                    03 · HUMAN TEAMMATE
                  </p>
                  <p className="mt-1 text-sm font-semibold text-text-primary">
                    BA, Sales, Dev, or QA joins the same room
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Product Snapshots */}
      <section
        id="product-snapshots"
        aria-labelledby="snapshots-heading"
        className="border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
              Section 06 · Product Snapshots
            </p>
            <h2
              id="snapshots-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Inside the MetaMate Product Surfaces
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base">
              Visual snapshots reconstructed directly from the analyzed codebase—click
              any surface or numbered hotspot to inspect the portal, live call,
              admin console, and DOM engine.
            </p>
          </div>

          <ProductSnapshotsGallery />
        </div>
      </section>

      {/* Section 7: Closing */}
      <section
        id="closing"
        aria-labelledby="closing-heading"
        className="bg-bg-secondary/50 py-20"
      >
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
            Section 07 · Closing
          </p>
          <h2
            id="closing-heading"
            className="text-editorial-lg mt-4 text-text-primary"
          >
            We skipped feature bloat—we brainstormed the bottleneck, dissected
            existing tools, and shipped a collaborative direction.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/build"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-secondary px-7 py-3 text-sm font-bold text-bg-primary transition-opacity hover:opacity-90"
            >
              <span>See What We Built</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/investigation"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 bg-bg-secondary px-7 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent-primary/50"
            >
              <span>Start Investigation</span>
            </Link>
          </div>
        </div>
      </section>

      <ChapterPagination next={NAV_CHAPTERS[1]} />
    </>
  );
}
