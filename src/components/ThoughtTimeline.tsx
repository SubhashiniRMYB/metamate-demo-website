"use client";

import Link from "next/link";
import { useState } from "react";
import { THOUGHT_TIMELINE } from "@/data/metamateContent";

export function ThoughtTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = THOUGHT_TIMELINE[activeIndex];

  return (
    <div className="space-y-6">
      {/* Interactive step selector strip */}
      <div
        role="tablist"
        aria-label="Build process timeline steps"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
      >
        {THOUGHT_TIMELINE.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.step}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`timeline-panel-${item.step}`}
              onClick={() => setActiveIndex(idx)}
              className={`flex min-h-14 flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-200 ${
                isActive
                  ? "border-accent-primary bg-bg-elevated text-text-primary"
                  : "border-white/10 bg-bg-secondary/70 text-text-muted hover:border-white/25 hover:text-text-primary"
              }`}
            >
              <span className="font-mono text-[11px] font-semibold tracking-wider text-accent-primary tabular-nums">
                {item.step}
              </span>
              <span className="mt-0.5 font-display text-xs font-bold tracking-wide">
                {item.phase}
              </span>
            </button>
          );
        })}
      </div>

      {/* Focused spotlight card */}
      <div
        id={`timeline-panel-${activeStep.step}`}
        role="tabpanel"
        aria-live="polite"
        className="flex flex-col justify-between gap-6 rounded-2xl border border-accent-primary/35 bg-bg-secondary p-6 sm:flex-row sm:items-center sm:p-8"
      >
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
            Step {activeStep.step} · {activeStep.phase}
          </p>
          <h3 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
            {activeStep.headline}
          </h3>
          <p className="max-w-2xl text-base text-text-muted">
            {activeStep.takeaway}
          </p>
        </div>

        <Link
          href={activeStep.href}
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-accent-primary/40 bg-accent-primary/15 px-6 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-accent-primary hover:text-bg-primary"
        >
          <span>{activeStep.linkLabel}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* Compact 7-step index in DOM for direct reading by visitors & AI browser agents */}
      <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-7">
        {THOUGHT_TIMELINE.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li
              key={item.step}
              className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                isActive
                  ? "border-accent-primary/45 bg-bg-elevated/80"
                  : "border-white/10 bg-bg-secondary/50"
              }`}
            >
              <div>
                <p className="font-mono text-xs font-semibold text-accent-primary tabular-nums">
                  {item.step}. {item.phase}
                </p>
                <h4 className="mt-2 font-display text-sm font-bold leading-snug text-text-primary">
                  {item.headline}
                </h4>
              </div>
              <Link
                href={item.href}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-secondary transition-colors hover:text-accent-primary"
              >
                <span>{item.linkLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
