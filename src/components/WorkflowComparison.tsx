"use client";

import { useState } from "react";
import { WORKFLOW_DIMENSIONS } from "@/data/metamateContent";

export function WorkflowComparison() {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleDimensions =
    selectedId === "all"
      ? WORKFLOW_DIMENSIONS
      : WORKFLOW_DIMENSIONS.filter((item) => item.id === selectedId);

  return (
    <div className="space-y-6">
      {/* Dimension filter controls */}
      <div
        role="group"
        aria-label="Filter workflow comparison dimensions"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => setSelectedId("all")}
          aria-pressed={selectedId === "all"}
          className={`min-h-11 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
            selectedId === "all"
              ? "border-accent-primary bg-accent-primary text-bg-primary"
              : "border-white/15 bg-bg-secondary text-text-muted hover:border-white/30 hover:text-text-primary"
          }`}
        >
          All 6 Dimensions
        </button>
        {WORKFLOW_DIMENSIONS.map((dim, idx) => {
          const active = selectedId === dim.id;
          return (
            <button
              key={dim.id}
              type="button"
              onClick={() => setSelectedId(dim.id)}
              aria-pressed={active}
              className={`min-h-11 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                active
                  ? "border-accent-secondary bg-accent-secondary/20 text-text-primary"
                  : "border-white/10 bg-bg-secondary text-text-muted hover:border-white/25 hover:text-text-primary"
              }`}
            >
              <span className="mr-1.5 font-mono text-accent-primary tabular-nums">
                0{idx + 1}
              </span>
              {dim.dimension}
            </button>
          );
        })}
      </div>

      {/* Comparison cards (accessible on both desktop and mobile without horizontal squishing) */}
      <div className="space-y-4">
        {visibleDimensions.map((dim, idx) => (
          <article
            key={dim.id}
            className="rounded-2xl border border-white/10 bg-bg-secondary p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4">
              <h3 className="font-display text-lg font-bold text-text-primary">
                <span className="mr-2 font-mono text-sm text-accent-primary tabular-nums">
                  {String(
                    WORKFLOW_DIMENSIONS.findIndex((d) => d.id === dim.id) + 1
                  ).padStart(2, "0")}
                  .
                </span>
                {dim.dimension}
              </h3>
              <span className="font-mono text-xs text-text-muted">
                Workflow Dimension {idx + 1} of {visibleDimensions.length}
              </span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-bg-primary/60 p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Traditional Demo Flow
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {dim.traditional}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-bg-primary/60 p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-secondary">
                  Typical AI-Only Workflow
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-primary/85">
                  {dim.typicalAiOnly}
                </p>
              </div>

              <div className="rounded-xl border border-accent-primary/35 bg-bg-elevated p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-primary">
                  MetaMate Direction (Human + AI)
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-primary">
                  {dim.metamateApproach}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
