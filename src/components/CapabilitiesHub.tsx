"use client";

import { useState } from "react";

interface Capability {
  title: string;
  tag: string;
  summary: string;
  detail: string;
  accent: "cyan" | "magenta" | "green";
}

interface TabGroup {
  id: string;
  label: string;
  headline: string;
  items: Capability[];
}

const TABS: TabGroup[] = [
  {
    id: "agents",
    label: "AI Agents",
    headline: "Autonomous execution grounded in real system state.",
    items: [
      {
        title: "Voice-First Demo Guide",
        tag: "SILERO + WHISPER + KOKORO",
        summary: "Natural 1–3 sentence spoken walkthroughs with 0.5s barge-in interruption.",
        detail:
          "Per-participant VAD isolates voices cleanly, filters self-echo, and streams sentence-by-sentence TTS directly into WebRTC calls.",
        accent: "cyan",
      },
      {
        title: "DOM-Text Perception",
        tag: "ZERO SCREENSHOT OVERHEAD",
        summary: "Reads live headings, visible text, and indexed clickables without heavy vision tokens.",
        detail:
          "Maps interactive targets via [data-mm-id] and highlights elements with a crisp #ff3b6b outline while explaining each step.",
        accent: "magenta",
      },
      {
        title: "Multi-Provider Fallback",
        tag: "GEMINI -> NVIDIA CHAIN",
        summary: "Automatic model rotation with cooldown tracking and zero dropped turns.",
        detail:
          "Walks configured primary and fallback models with a 20s timeout and preserves tool-call signatures across providers.",
        accent: "green",
      },
    ],
  },
  {
    id: "demos",
    label: "Live Demos",
    headline: "Zero-install browser rooms that launch on demand.",
    items: [
      {
        title: "Instant Connect Now",
        tag: "~60S COLD START",
        summary: "Spawns a dedicated Chromium + LiveKit room and emails personal join links.",
        detail:
          "Polls readiness live from starting -> live while automatically inviting assigned BA, Sales, Dev, and Tester teammates.",
        accent: "green",
      },
      {
        title: "Timezone-Aware Booking",
        tag: "ICS + SMTP INVITES",
        summary: "Interactive slot grid in the visitor's local timezone with conflict locking.",
        detail:
          "Sends HTML emails and METHOD:REQUEST calendar attachments so prospects and teams stay aligned effortlessly.",
        accent: "cyan",
      },
      {
        title: "Authenticated App Tours",
        tag: "READ-ONLY GUARDRAILS",
        summary: "Signs into staging or demo accounts and tours up to 6 key screens automatically.",
        detail:
          "Blocks destructive mutations (save, delete, publish, logout) and explains what protected actions would do instead.",
        accent: "magenta",
      },
    ],
  },
  {
    id: "architecture",
    label: "Hosted Reliability",
    headline: "Built to stay fast and crisp after production deployment.",
    items: [
      {
        title: "GPU-Only Motion",
        tag: "TRANSFORM + OPACITY",
        summary: "Animations stick strictly to compositor-friendly properties at 150–320ms.",
        detail:
          "No sluggish 1.5s scroll traps or layout-thrashing keyframes—stays responsive on laptops, mobile, and hosted CDNs.",
        accent: "cyan",
      },
      {
        title: "SSR-Safe Scroll Reveals",
        tag: "ZERO BLANK SECTIONS",
        summary: "Above-the-fold content renders visible immediately with safe observer fallbacks.",
        detail:
          "Prevents sections from ever getting stuck at opacity: 0 if hydration is delayed or reduced motion is enabled.",
        accent: "green",
      },
      {
        title: "Explicit Media Sizing",
        tag: "0.00 CLS VIDEO",
        summary: "Aspect-locked video and next/image assets load cleanly with poster framing.",
        detail:
          "Metadata preloading and explicit dimensions guarantee zero layout shift during initial page paint.",
        accent: "magenta",
      },
    ],
  },
];

const ACCENT_STYLES: Record<Capability["accent"], string> = {
  cyan: "text-[#00f0ff] border-[#00f0ff]/30 bg-[#00f0ff]/10",
  magenta: "text-[#ff2a85] border-[#ff2a85]/30 bg-[#ff2a85]/10",
  green: "text-[#22ff88] border-[#22ff88]/30 bg-[#22ff88]/10",
};

export function CapabilitiesHub() {
  const [activeTab, setActiveTab] = useState<string>(TABS[0].id);
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    setExpandedIndex(0);
  };

  return (
    <section id="capabilities" className="border-t border-white/10 bg-[#05070d] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ff2a85]/30 bg-[#ff2a85]/10 px-3 py-1 font-mono text-xs tracking-wider text-[#ff2a85]">
              SYSTEM ARCHITECTURE
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Engineered for speed &amp; interaction
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              {current.headline}
            </p>
          </div>

          {/* Interactive Tabs */}
          <div
            role="tablist"
            aria-label="Capability categories"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#0b101b] p-1.5"
          >
            {TABS.map((tab) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-semibold transition-all duration-150 ${
                    selected
                      ? "bg-[#00f0ff] text-black shadow-[0_0_20px_rgba(0,240,255,0.35)]"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {current.items.map((item, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setExpandedIndex(idx)}
                className={`chaos-card flex h-full flex-col justify-between rounded-2xl border p-6 text-left ${
                  isExpanded
                    ? "border-[#00f0ff]/60 bg-[#0d1424]"
                    : "border-white/10 bg-[#0b101b]"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${ACCENT_STYLES[item.accent]}`}
                  >
                    {item.tag}
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{item.summary}</p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p
                    className={`text-xs leading-5 transition-colors duration-150 ${
                      isExpanded ? "text-slate-200" : "text-slate-400"
                    }`}
                  >
                    {item.detail}
                  </p>
                  <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#00f0ff]">
                    <span>{isExpanded ? "ACTIVE SPEC" : "INSPECT SPEC"}</span>
                    <span>&rarr;</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
