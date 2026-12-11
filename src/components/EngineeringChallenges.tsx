"use client";

import { useState } from "react";
import { ENGINEERING_CHALLENGES } from "@/data/metamateContent";

export function EngineeringChallenges() {
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {focusedIdx !== null && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setFocusedIdx(null)}
            className="min-h-10 rounded-full border border-white/15 bg-bg-secondary px-4 py-1.5 text-xs font-medium text-text-primary hover:border-accent-primary/50"
          >
            Clear highlight
          </button>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {ENGINEERING_CHALLENGES.map((item, idx) => {
          const isFocused = focusedIdx === idx;
          return (
            <article
              key={item.hurdle}
              className={`rounded-2xl border p-6 transition-colors duration-200 ${
                isFocused
                  ? "border-accent-primary bg-bg-elevated"
                  : "border-white/10 bg-bg-secondary"
              }`}
            >
              <button
                type="button"
                onClick={() => setFocusedIdx(isFocused ? null : idx)}
                aria-expanded={true}
                className="flex w-full items-start justify-between gap-3 text-left"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-accent-primary tabular-nums">
                    HURDLE 0{idx + 1}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug text-text-primary">
                    {item.hurdle}
                  </h3>
                </div>
              </button>

              <div className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-sm leading-relaxed">
                <p className="text-text-primary/90">
                  <span className="font-mono text-xs font-semibold text-accent-secondary">
                    Approach:{" "}
                  </span>
                  {item.approach}
                </p>
                <p className="text-text-muted">
                  <span className="font-mono text-xs font-semibold text-text-muted">
                    Trade-off:{" "}
                  </span>
                  {item.tradeoff}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
