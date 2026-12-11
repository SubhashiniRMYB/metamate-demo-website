import type { CapabilityStatus } from "@/data/metamateContent";

const STATUS_CONFIG: Record<
  CapabilityStatus,
  { label: string; dotClass: string; badgeClass: string; symbol: string }
> = {
  implemented: {
    label: "Implemented",
    symbol: "●",
    dotClass: "bg-emerald-400",
    badgeClass:
      "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  },
  experimental: {
    label: "Partial / Experimental",
    symbol: "◐",
    dotClass: "bg-accent-secondary",
    badgeClass:
      "border-accent-secondary/35 bg-accent-secondary/10 text-accent-secondary",
  },
  planned: {
    label: "Planned Scope",
    symbol: "○",
    dotClass: "bg-accent-primary",
    badgeClass:
      "border-accent-primary/35 bg-accent-primary/10 text-accent-primary",
  },
};

export function StatusBadge({ status }: { status: CapabilityStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium tracking-wide ${cfg.badgeClass}`}
    >
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${cfg.dotClass}`} />
      <span>{cfg.label}</span>
    </span>
  );
}
