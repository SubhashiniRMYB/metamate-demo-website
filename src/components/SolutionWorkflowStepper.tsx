import { METAMATE_WORKFLOW_STEPS } from "@/data/metamateContent";

export function SolutionWorkflowStepper() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {METAMATE_WORKFLOW_STEPS.map((item) => {
          const isCollabStep = Number(item.step) >= 8;
          return (
            <article
              key={item.step}
              className={`flex flex-col justify-between rounded-2xl border p-5 ${
                isCollabStep
                  ? "border-accent-primary/40 bg-bg-elevated"
                  : "border-white/10 bg-bg-secondary"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-accent-primary tabular-nums">
                    STEP {item.step}
                  </span>
                  {isCollabStep && (
                    <span className="rounded-full border border-accent-primary/35 bg-accent-primary/15 px-2 py-0.5 font-mono text-[10px] font-medium text-accent-primary">
                      Human + AI
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-base font-bold leading-snug text-text-primary">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-text-muted">
                {item.detail}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
