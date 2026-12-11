"use client";

import { useEffect, useState } from "react";

interface Scenario {
  id: string;
  label: string;
  badge: string;
  chaosInput: string;
  steps: string[];
  codeTitle: string;
  code: string;
  metrics: { label: string; before: string; after: string }[];
}

const SCENARIOS: Scenario[] = [
  {
    id: "demos",
    label: "Manual Demo Calls",
    badge: "Live AI Guide",
    chaosInput: "3-day scheduling lag · missed timezones · repetitive slide decks",
    steps: [
      "Parse product DOM & build grounded brief",
      "Spawn Playwright 1280x800 live browser",
      "Stream screen + Kokoro voice into LiveKit",
      "Enable real-time barge-in Q&A",
    ],
    codeTitle: "chaos.compile('live-demo-agent')",
    code: `export const demoPipeline = createAgent({
  product: "CHAOS.EXE Platform",
  vision: "dom-text-map", // zero-screenshot latency
  voice: { vad: "silero", stt: "whisper-turbo", tts: "kokoro" },
  guardrails: ["domain-lock", "read-only-safe"],
  bargeIn: { enabled: true, thresholdSec: 0.5 },
});`,
    metrics: [
      { label: "Time to Demo", before: "48 hrs", after: "~45 sec" },
      { label: "DOM Action Latency", before: "3.4 s", after: "240 ms" },
      { label: "Barge-in Cutover", before: "Manual", after: "0.5 s" },
    ],
  },
  {
    id: "legacy",
    label: "Spaghetti Legacy",
    badge: "Refactor Engine",
    chaosInput: "Untyped callbacks · circular imports · zero test coverage",
    steps: [
      "Trace dependency graph & isolate side effects",
      "Extract pure TypeScript domain contracts",
      "Generate deterministic App Router boundaries",
      "Verify typecheck, lint & production build",
    ],
    codeTitle: "chaos.compile('clean-architecture')",
    code: `export async function executeTransform(input: ChaosInput) {
  const ast = parseDependencyGraph(input.modules);
  const contracts = synthesizeStrictTypes(ast);
  return emitProductionModule(contracts, {
    zeroRuntimeOverhead: true,
    gpuCompositedUI: true,
  });
}`,
    metrics: [
      { label: "Bundle Weight", before: "1.8 MB", after: "142 KB" },
      { label: "Build Time", before: "4m 10s", after: "14 s" },
      { label: "Type Safety", before: "42%", after: "100%" },
    ],
  },
  {
    id: "workflows",
    label: "Broken Pipelines",
    badge: "Auto-Heal",
    chaosInput: "429 rate limits · silent webhook drops · brittle single-provider calls",
    steps: [
      "Detect provider 429 / 503 failure signatures",
      "Activate cooldown window & route fallback chain",
      "Preserve tool-call context across providers",
      "Emit structured telemetry & retry audit",
    ],
    codeTitle: "chaos.compile('resilient-llm-router')",
    code: `export const router = createFallbackChain({
  primary: ["gemini-3.5-flash", "gemini-3.6-flash"],
  fallback: ["nvidia/nemotron-3.5-lightning-30b-a3b"],
  cooldownSec: 60,
  timeoutMs: 20_000,
  preserveToolSignatures: true,
});`,
    metrics: [
      { label: "Uptime Under Load", before: "91.2%", after: "99.94%" },
      { label: "Failover Switch", before: "Timeout", after: "< 50 ms" },
      { label: "Dropped Turns", before: "14%", after: "0%" },
    ],
  },
  {
    id: "ui",
    label: "Sluggish Hosted UI",
    badge: "60fps Motion",
    chaosInput: "Stuck scroll reveals · layout thrashing · hydration flicker",
    steps: [
      "Replace layout animations with transform/opacity",
      "Keep SSR fold visible with safe reveal fallback",
      "Preload metadata + explicit aspect-video box",
      "Respect prefers-reduced-motion automatically",
    ],
    codeTitle: "chaos.compile('reliable-motion')",
    code: `export const motionSpec = {
  properties: ["transform", "opacity"], // GPU only
  durationMs: { hover: 180, reveal: 300 },
  ssrSafeFallback: true,
  clsScore: 0.0,
};`,
    metrics: [
      { label: "Interaction Delay", before: "380 ms", after: "16 ms" },
      { label: "Layout Shift (CLS)", before: "0.24", after: "0.00" },
      { label: "Frame Rate", before: "28 fps", after: "60 fps" },
    ],
  },
];

export function ChaosToCodeLab() {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const [stage, setStage] = useState<number>(4);
  const [copied, setCopied] = useState(false);

  const scenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  useEffect(() => {
    if (stage >= 4) return;
    const timer = window.setTimeout(() => {
      setStage((s) => Math.min(4, s + 1));
    }, 170);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const selectScenario = (id: string) => {
    setActiveId(id);
    setStage(0);
    setCopied(false);
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(scenario.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const progressPct = (stage / 4) * 100;

  return (
    <section id="chaos-lab" className="relative border-t border-white/10 bg-[#060911] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-3 py-1 font-mono text-xs tracking-wider text-[#00f0ff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22ff88]" />
              INTERACTIVE COMPILER
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Watch <span className="text-[#00f0ff]">Chaos</span> compile into{" "}
              <span className="text-[#22ff88]">Code</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Pick a bottleneck below to run a live simulated compile pass—fast, deterministic, and built for production.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setStage(0)}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#22ff88]/40 bg-[#22ff88]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#22ff88] transition-all duration-150 hover:bg-[#22ff88]/20 active:scale-95"
          >
            <span>&#9654;</span> Re-run Compile
          </button>
        </div>

        {/* Scenario switcher pills */}
        <div className="mb-6 flex flex-wrap gap-2.5">
          {SCENARIOS.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectScenario(item.id)}
                className={`rounded-xl border px-4 py-2.5 text-left transition-all duration-150 active:scale-[0.98] ${
                  isSelected
                    ? "border-[#00f0ff]/70 bg-[#00f0ff]/12 text-white shadow-[0_0_24px_rgba(0,240,255,0.16)]"
                    : "border-white/10 bg-[#0b101b] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <div className="text-sm font-semibold">{item.label}</div>
                <div className="font-mono text-[11px] text-[#00f0ff]">{item.badge}</div>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Terminal */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Pipeline Stages */}
          <div className="rounded-2xl border border-white/10 bg-[#0b101b] p-5 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs text-[#ff2a85]">INPUT // CHAOS_STREAM</span>
              <span className="font-mono text-xs text-slate-400">{Math.round(progressPct)}%</span>
            </div>
            <div className="mb-4 rounded-xl border border-[#ff2a85]/25 bg-[#ff2a85]/5 px-3.5 py-2.5 font-mono text-xs text-slate-200">
              {scenario.chaosInput}
            </div>

            {/* Fast progress bar */}
            <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#ff2a85] via-[#00f0ff] to-[#22ff88] transition-[width] duration-200 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="space-y-2.5">
              {scenario.steps.map((stepText, idx) => {
                const done = stage > idx;
                const active = stage === idx;
                return (
                  <div
                    key={stepText}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs transition-all duration-150 ${
                      done
                        ? "border-[#22ff88]/30 bg-[#22ff88]/8 text-slate-100"
                        : active
                          ? "border-[#00f0ff]/50 bg-[#00f0ff]/10 text-white"
                          : "border-white/5 bg-white/[0.02] text-slate-500"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                        done
                          ? "bg-[#22ff88] text-black"
                          : active
                            ? "bg-[#00f0ff] text-black"
                            : "bg-white/10 text-slate-400"
                      }`}
                    >
                      {done ? "✓" : idx + 1}
                    </span>
                    <span className="font-mono leading-5">{stepText}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Output Code + Live Metrics */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b101b] p-5 lg:col-span-7">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-[#22ff88]">
                  OUTPUT // {scenario.codeTitle}
                </span>
                <button
                  type="button"
                  onClick={copyCode}
                  className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#00f0ff]/50 hover:text-[#00f0ff]"
                >
                  {copied ? "Copied!" : "Copy Code"}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#05070d] p-4 font-mono text-xs leading-6 text-slate-200 sm:text-[13px]">
                <code>{scenario.code}</code>
              </pre>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {scenario.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/10 bg-[#05070d] p-3.5 transition-colors hover:border-[#00f0ff]/40"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {m.label}
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-mono text-xs text-slate-500 line-through">{m.before}</span>
                    <span className="font-[family-name:var(--font-display)] text-lg font-bold text-[#22ff88]">
                      {stage >= 4 ? m.after : "..."}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
