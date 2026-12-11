import type { Metadata } from "next";
import Link from "next/link";
import { ChapterPagination, PageSectionIndex } from "@/components/ChapterNav";
import { WorkflowComparison } from "@/components/WorkflowComparison";
import {
  BUSINESS_USER_GROUPS,
  COMPETITORS,
  FRICTION_POINTS,
  NAV_CHAPTERS,
  TRADITIONAL_JOURNEY_STEPS,
} from "@/data/metamateContent";

export const metadata: Metadata = {
  title: "02. Investigation — Understanding the Real Problem",
  description:
    "Who needs live demos, why traditional scheduling stalls, what Karumi, Supersonik, Rep, Demu, and Naoma do, and why Human + AI wins.",
};

const INVESTIGATION_SECTIONS = [
  { id: "business-need", label: "Business Need" },
  { id: "existing-experience", label: "Traditional Friction" },
  { id: "market-solutions", label: "Competitors" },
  { id: "workflow-comparison", label: "Workflow Matrix" },
  { id: "opportunity", label: "Opportunity" },
];

export default function InvestigationPage() {
  return (
    <>
      <PageSectionIndex
        chapterNumber="02"
        chapterTitle="Investigation"
        sections={INVESTIGATION_SECTIONS}
      />

      {/* Page Header */}
      <section className="bg-editorial-grid border-b border-white/10 py-18 sm:py-22">
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
            02 · INVESTIGATION — RESEARCH AND MARKET DISCOVERY
          </p>
          <h1 className="text-editorial-hero mt-4 max-w-4xl text-text-primary">
            Field Notes: Dissecting the Demo Bottleneck.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-muted">
            We scouted five buyer segments, traced the seven-step legacy demo
            funnel, and tore down five live AI demo platforms.
          </p>
        </div>
      </section>

      {/* Section 1: Understanding the Business Need */}
      <section
        id="business-need"
        aria-labelledby="business-need-heading"
        className="border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
              Section 01 · Business Need
            </p>
            <h2
              id="business-need-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Five Teams Stuck in the Demo Loop
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_USER_GROUPS.map((group, idx) => (
              <article
                key={group.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-bg-secondary p-6"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-accent-primary tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-text-primary">
                    {group.audience}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                    {group.bottleneck}
                  </p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 text-sm font-medium text-accent-secondary">
                  → {group.outcome}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Understanding the Existing Experience */}
      <section
        id="existing-experience"
        aria-labelledby="existing-experience-heading"
        className="border-b border-white/10 bg-bg-secondary/40 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
              Section 02 · Existing Experience
            </p>
            <h2
              id="existing-experience-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Seven Hops Just to See the Software
            </h2>
          </div>

          <ol
            aria-label="Traditional product demo journey steps"
            className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-7"
          >
            {TRADITIONAL_JOURNEY_STEPS.map((label, idx) => (
              <li
                key={label}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-bg-secondary p-4"
              >
                <span className="font-mono text-xs text-accent-primary tabular-nums">
                  0{idx + 1}
                </span>
                <span className="mt-2 font-display text-sm font-bold text-text-primary">
                  {label}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {FRICTION_POINTS.map((friction, idx) => (
              <div
                key={friction.title}
                className="rounded-2xl border border-white/10 bg-bg-primary/70 p-5"
              >
                <span className="font-mono text-xs text-accent-secondary tabular-nums">
                  FRICTION 0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-text-primary">
                  {friction.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                  {friction.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Existing Market Solutions */}
      <section
        id="market-solutions"
        aria-labelledby="market-solutions-heading"
        className="border-b border-white/10 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
                Section 03 · Existing Market Solutions
              </p>
              <h2
                id="market-solutions-heading"
                className="text-editorial-lg mt-3 text-text-primary"
              >
                Five Competitors Dissected
              </h2>
            </div>
            <p className="rounded-xl border border-accent-secondary/35 bg-bg-secondary px-4 py-2.5 font-mono text-xs text-accent-secondary">
              Observed facts separated from our hypotheses
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMPETITORS.map((comp) => (
              <article
                key={comp.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-bg-secondary p-6"
              >
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <h3 className="font-display text-xl font-bold text-text-primary">
                      {comp.name}
                    </h3>
                    <span className="rounded-full border border-white/15 bg-bg-primary px-3 py-1 font-mono text-[11px] text-accent-secondary">
                      {comp.tag}
                    </span>
                  </div>

                  <p className="text-text-primary/90">
                    <span className="font-mono text-[11px] uppercase text-text-muted">
                      Offers:{" "}
                    </span>
                    {comp.offers}
                  </p>
                  <p className="text-text-muted">
                    <span className="font-mono text-[11px] uppercase text-text-muted">
                      Flow:{" "}
                    </span>
                    {comp.mechanics}
                  </p>
                </div>

                <div className="mt-4 rounded-xl border border-accent-primary/25 bg-bg-elevated p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent-primary">
                    What We Learned
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-text-primary/90">
                    {comp.takeaway}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Reverse Engineering Their Workflows */}
      <section
        id="workflow-comparison"
        aria-labelledby="workflow-comparison-heading"
        className="border-b border-white/10 bg-bg-secondary/40 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
              Section 04 · Reverse-Engineered Workflows
            </p>
            <h2
              id="workflow-comparison-heading"
              className="text-editorial-lg mt-3 text-text-primary"
            >
              Six Axes of Live Demo Mechanics
            </h2>
          </div>

          <WorkflowComparison />
        </div>
      </section>

      {/* Section 5: Identifying the Opportunity */}
      <section
        id="opportunity"
        aria-labelledby="opportunity-heading"
        className="py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-accent-primary/35 bg-bg-secondary p-8 sm:p-12">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-primary">
              Section 05 · The Opportunity
            </p>
            <h2
              id="opportunity-heading"
              className="text-editorial-xl mt-3 max-w-4xl text-text-primary"
            >
              We Weren&apos;t Looking for Another AI Presenter. We Were Looking
              for a Better Collaboration Model.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
              AI excels at repeatable live walkthroughs. Humans excel at pricing,
              edge cases, and trust. MetaMate unites both inside one call.
            </p>

            <div className="mt-7">
              <Link
                href="/solution"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-primary px-7 py-3 text-sm font-bold text-bg-primary transition-opacity hover:opacity-90"
              >
                <span>Explore The Solution</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ChapterPagination prev={NAV_CHAPTERS[0]} next={NAV_CHAPTERS[2]} />
    </>
  );
}
