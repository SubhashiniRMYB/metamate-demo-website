import type { Metadata } from "next";
import Link from "next/link";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ChapterPagination, PageSectionIndex } from "@/components/ChapterNav";
import { ProductSnapshotsGallery } from "@/components/ProductSnapshotsGallery";
import { SolutionWorkflowStepper } from "@/components/SolutionWorkflowStepper";
import { StatusBadge } from "@/components/StatusBadge";
import { CORE_CAPABILITIES, NAV_CHAPTERS } from "@/data/metamateContent";

export const metadata: Metadata = {
  title: "03. The Solution — Introducing MetaMate",
  description:
    "Meet MetaMate, your demo's best teammate. 10-step live call flow, implemented vs. planned capabilities, system topology, and Human + AI collaboration.",
};

const SOLUTION_SECTIONS = [
  { id: "product-introduction", label: "Introduction" },
  { id: "how-metamate-works", label: "10-Step Flow" },
  { id: "core-capabilities", label: "Capabilities" },
  { id: "architecture", label: "Architecture" },
  { id: "ui-snapshots", label: "UI Snapshots" },
  { id: "human-ai-difference", label: "Human + AI" },
];

export default function SolutionPage() {
  return (
    <>
      <PageSectionIndex
        chapterNumber="03"
        chapterTitle="The Solution"
        sections={SOLUTION_SECTIONS}
      />

      {/* Section 1: Product Introduction */}
      <section
        id="product-introduction"
        aria-labelledby="solution-hero-heading"
        className="bg-editorial-grid border-b border-white/10 py-18 sm:py-22"
      >
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
            03 · THE SOLUTION — METAMATE PRODUCT VISION
          </p>
          <h1
            id="solution-hero-heading"
            className="text-editorial-hero mt-4 max-w-4xl text-text-primary"
          >
            Meet MetaMate. Your Demo&apos;s Best Teammate.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-muted">
            MetaMate joins live video calls, shares its browser screen, drives
            real software, answers spoken questions, and brings a human
            teammate into the same room when needed.
          </p>
        </div>
      </section>

      {/* Section 2: How MetaMate Works */}
      <section
        id="how-metamate-works"
        aria-labelledby="workflow-heading"
        className="border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
              Section 02 · Conceptual Flow
            </p>
            <h2
              id="workflow-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              How MetaMate Works in Ten Steps
            </h2>
          </div>

          <SolutionWorkflowStepper />
        </div>
      </section>

      {/* Section 3: Core Capabilities */}
      <section
        id="core-capabilities"
        aria-labelledby="capabilities-heading"
        className="border-b border-white/10 bg-bg-secondary/40 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
              Section 03 · Core Capabilities
            </p>
            <h2
              id="capabilities-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Live Today vs. Planned Scope
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CORE_CAPABILITIES.map((cap) => (
              <article
                key={cap.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-bg-secondary p-6"
              >
                <div>
                  <StatusBadge status={cap.status} />
                  <h3 className="mt-3.5 font-display text-lg font-bold text-text-primary">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-primary/90">
                    {cap.summary}
                  </p>
                </div>

                <p className="mt-4 border-t border-white/10 pt-3 font-mono text-xs text-text-muted">
                  {cap.spec}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Architecture */}
      <section
        id="architecture"
        aria-labelledby="architecture-heading"
        className="border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
              Section 04 · Architecture
            </p>
            <h2
              id="architecture-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Honest Technical Blueprint
            </h2>
          </div>

          <ArchitectureDiagram />
        </div>
      </section>

      {/* Section 4b: UI Snapshots */}
      <section
        id="ui-snapshots"
        aria-labelledby="solution-snapshots-heading"
        className="border-b border-white/10 bg-bg-secondary/40 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
              Section 04b · Product UI Snapshots
            </p>
            <h2
              id="solution-snapshots-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Interactive Surface Snapshots
            </h2>
          </div>

          <ProductSnapshotsGallery />
        </div>
      </section>

      {/* Section 5: The Human + AI Difference */}
      <section
        id="human-ai-difference"
        aria-labelledby="difference-heading"
        className="py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
              Section 05 · The Human + AI Difference
            </p>
            <h2
              id="difference-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Built to Augment People, Not Sideline Them.
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-bg-secondary p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
                Traditional Demo
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-text-primary">
                Human-Led
              </h3>
              <p className="mt-2.5 text-sm text-text-muted">
                High judgment, slow scheduling, repetitive intro tours.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-bg-secondary p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
                Autonomous AI Demo
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-text-primary">
                AI-Led Solo
              </h3>
              <p className="mt-2.5 text-sm text-text-muted">
                Instant availability, brittle on custom deals and edge cases.
              </p>
            </article>

            <article className="rounded-2xl border border-accent-primary bg-bg-elevated p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
                MetaMate
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-text-primary">
                AI-Led With Human Collaboration
              </h3>
              <p className="mt-2.5 text-sm text-text-primary">
                Queue-free live browser tours paired with same-room specialist
                backups.
              </p>
            </article>
          </div>

          <div className="mt-8">
            <Link
              href="/build"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-primary px-7 py-3 text-sm font-bold text-bg-primary transition-opacity hover:opacity-90"
            >
              <span>Inspect The Build</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <ChapterPagination prev={NAV_CHAPTERS[1]} next={NAV_CHAPTERS[3]} />
    </>
  );
}
