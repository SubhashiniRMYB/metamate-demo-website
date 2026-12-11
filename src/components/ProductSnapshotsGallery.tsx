"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface Hotspot {
  id: string;
  xPct: number;
  yPct: number;
  label: string;
  detail: string;
}

interface ProductSnapshot {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  modules: string[];
  badgeClass: string;
  description: string;
  hotspots: Hotspot[];
}

const SNAPSHOTS: ProductSnapshot[] = [
  {
    id: "public-portal",
    index: "01",
    title: "Public Showcase & Booking Modal",
    subtitle: "Connect Now (~60s) & Timezone-Aware Scheduling",
    src: "/snapshots/public-portal.jpg",
    alt: "MetaMate Public Showcase and Live Demo Booking Modal snapshot",
    modules: ["server/static/index.html", "server/app.py", "server/demos.py"],
    badgeClass: "text-accent-secondary",
    description:
      "Visitors pick a product from the floating launcher or showcase cards, then either start an instant LiveKit room via Connect now or book a conflict-checked slot in their local timezone.",
    hotspots: [
      {
        id: "launcher",
        xPct: 89,
        yPct: 92,
        label: "Floating Launcher Pill",
        detail:
          "Always-available bottom-right launcher pill loading live products from GET /api/products.",
      },
      {
        id: "connect-now",
        xPct: 50,
        yPct: 40,
        label: "Connect Now (~60s)",
        detail:
          "Spawns voice_agent.py via subprocess and polls GET /api/demos/{id}/status every 3s until live.",
      },
      {
        id: "slots",
        xPct: 50,
        yPct: 58,
        label: "Timezone Slot Grid",
        detail:
          "Renders available vs. busy slots using Intl.DateTimeFormat and dispatches .ics calendar invites.",
      },
    ],
  },
  {
    id: "livekit-screenshare",
    index: "02",
    title: "LiveKit Call & Playwright Screen Share",
    subtitle: "Real-Time Voice Walkthrough + #ff3b6b Visual Pointer",
    src: "/snapshots/livekit-screenshare.jpg",
    alt: "MetaMate LiveKit Video Call and Playwright Screen Share snapshot",
    modules: ["voice_agent.py", "livekit_room.py", "browser.py"],
    badgeClass: "text-emerald-300",
    description:
      "MetaMate joins meet.livekit.io as a participant streaming a 1280x800 Chromium viewport at 10 FPS alongside 24 kHz Kokoro voice, while prospects and sales teammates interrupt or ask questions anytime.",
    hotspots: [
      {
        id: "highlight",
        xPct: 14,
        yPct: 48,
        label: "#ff3b6b Element Highlight",
        detail:
          "HIGHLIGHT_JS draws a 4px hot-pink outline for 8 seconds so attendees see what MetaMate points at.",
      },
      {
        id: "voice-tile",
        xPct: 85,
        yPct: 22,
        label: "Silero + Whisper + Kokoro",
        detail:
          "Per-participant 16 kHz VAD + faster-whisper STT + 0.5s barge-in echo filtering with streaming Kokoro TTS.",
      },
      {
        id: "teammates",
        xPct: 85,
        yPct: 75,
        label: "Human + AI Room",
        detail:
          "Assigned BA, Sales, Dev, and Tester teammates receive personal join links in the exact same call.",
      },
    ],
  },
  {
    id: "admin-calendar",
    index: "03",
    title: "Admin Operations Console",
    subtitle: "Weekly Slot Grid, Role Teams, SMTP & Live Logs",
    src: "/snapshots/admin-calendar.jpg",
    alt: "MetaMate Admin Operations Console weekly calendar and logs snapshot",
    modules: ["server/static/admin.html", "server/db.py", "server/mailer.py"],
    badgeClass: "text-accent-primary",
    description:
      "HTTP Basic–protected console managing products (with optional demo login credentials), people directory, weekly availability calendar, SMTP test delivery, and live subprocess logs.",
    hotspots: [
      {
        id: "tabs",
        xPct: 33,
        yPct: 5,
        label: "4-Tab Operations UI",
        detail:
          "Switches cleanly between Products (Re-learn brief), People, Calendar, and Email (SMTP) settings.",
      },
      {
        id: "cal-grid",
        xPct: 33,
        yPct: 56,
        label: "7-Day Capacity Grid",
        detail:
          "Color-codes Free, Live, and Scheduled blocks; auto-refreshes every 20s and respects MAX_PARALLEL_DEMOS.",
      },
      {
        id: "log-viewer",
        xPct: 83,
        yPct: 81,
        label: "Runtime Log Terminal",
        detail:
          "Fetches the latest 200 filtered lines from logs/meeting-{id}.log plus invite delivery status per attendee.",
      },
    ],
  },
  {
    id: "dom-perception",
    index: "04",
    title: "DOM-Text Perception & Brief Engine",
    subtitle: "Zero-Screenshot Element Indexing & Grounded Knowledge",
    src: "/snapshots/dom-perception.jpg",
    alt: "MetaMate DOM-Text Perception Layer and Product Brief Engine snapshot",
    modules: ["browser.py", "product_brief.py", "llm_config.py"],
    badgeClass: "text-accent-secondary",
    description:
      "Instead of sending slow screenshots to the LLM, MetaMate indexes visible clickables as [data-mm-id] numbers and pairs screen text with cached briefs/*.md summaries through a Gemini -> NVIDIA fallback chain.",
    hotspots: [
      {
        id: "mm-ids",
        xPct: 16,
        yPct: 35,
        label: "[data-mm-id] Indexing",
        detail:
          "MARK_CLICKABLES_JS numbers visible links and buttons so the LLM clicks deterministically without vision latency.",
      },
      {
        id: "brief-panel",
        xPct: 72,
        yPct: 54,
        label: "Cached Product Brief",
        detail:
          "Synthesizes WHAT IT IS, KEY FEATURES, MAIN WORKFLOWS, PRICING, and NOT COVERED to prevent hallucinations.",
      },
      {
        id: "fallback",
        xPct: 82,
        yPct: 11,
        label: "Gemini -> NVIDIA + Guardrails",
        detail:
          "20s LLM timeout with rate-limit cooldowns plus DANGEROUS regex blocking destructive save/delete/logout clicks.",
      },
    ],
  },
];

export function ProductSnapshotsGallery() {
  const [activeId, setActiveId] = useState<string>(SNAPSHOTS[0].id);
  const [showHotspots, setShowHotspots] = useState<boolean>(true);
  const [activeHotspotId, setActiveHotspotId] = useState<string>(SNAPSHOTS[0].hotspots[0].id);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeIndex = SNAPSHOTS.findIndex((s) => s.id === activeId);
  const current = SNAPSHOTS[activeIndex >= 0 ? activeIndex : 0];
  const activeHotspot =
    current.hotspots.find((h) => h.id === activeHotspotId) ?? current.hotspots[0];

  const selectSnapshot = (snap: ProductSnapshot) => {
    setActiveId(snap.id);
    setActiveHotspotId(snap.hotspots[0].id);
  };

  const stepSnapshot = (delta: number) => {
    const nextIdx = (activeIndex + delta + SNAPSHOTS.length) % SNAPSHOTS.length;
    selectSnapshot(SNAPSHOTS[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        const nextIdx = (activeIndex + 1) % SNAPSHOTS.length;
        selectSnapshot(SNAPSHOTS[nextIdx]);
      }
      if (e.key === "ArrowLeft") {
        const prevIdx = (activeIndex - 1 + SNAPSHOTS.length) % SNAPSHOTS.length;
        selectSnapshot(SNAPSHOTS[prevIdx]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, activeIndex]);

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHotspots((v) => !v)}
            className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold transition-colors duration-150 ${
              showHotspots
                ? "border-accent-primary/60 bg-accent-primary/15 text-accent-primary"
                : "border-white/15 bg-bg-secondary text-text-muted hover:text-text-primary"
            }`}
          >
            {showHotspots ? "Hotspots: ON" : "Hotspots: OFF"}
          </button>
          <button
            type="button"
            onClick={() => stepSnapshot(-1)}
            aria-label="Previous snapshot"
            className="rounded-xl border border-white/15 bg-bg-secondary px-3 py-2 font-mono text-xs text-text-primary transition-colors duration-150 hover:border-accent-secondary/50"
          >
            &larr; Prev
          </button>
          <button
            type="button"
            onClick={() => stepSnapshot(1)}
            aria-label="Next snapshot"
            className="rounded-xl border border-white/15 bg-bg-secondary px-3 py-2 font-mono text-xs text-text-primary transition-colors duration-150 hover:border-accent-secondary/50"
          >
            Next &rarr;
          </button>
        </div>

        <span className="font-mono text-xs text-text-muted tabular-nums">
          Snapshot {current.index} / 0{SNAPSHOTS.length}
        </span>
      </div>

      {/* 4 Snapshot Selector Thumbnails */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SNAPSHOTS.map((snap) => {
          const selected = snap.id === current.id;
          return (
            <button
              key={snap.id}
              type="button"
              onClick={() => selectSnapshot(snap)}
              className={`group flex items-center gap-3 rounded-xl border p-2.5 text-left transition-all duration-150 ${
                selected
                  ? "border-accent-primary/70 bg-bg-elevated shadow-lg"
                  : "border-white/10 bg-bg-secondary hover:border-white/25"
              }`}
            >
              <div className="relative aspect-video w-20 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-black">
                <Image
                  src={snap.src}
                  alt={snap.title}
                  width={320}
                  height={180}
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className={`font-mono text-[10px] font-bold tracking-widest ${snap.badgeClass}`}>
                  SURFACE {snap.index}
                </span>
                <div className="truncate font-display text-xs font-bold text-text-primary">
                  {snap.title}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Spotlight Frame */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/15 bg-bg-secondary p-3 lg:col-span-8">
          <div className="mb-2.5 flex items-center justify-between px-1">
            <span className="font-mono text-xs font-semibold text-text-primary">
              {current.index} {"//"} {current.title}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="rounded-lg border border-accent-secondary/40 bg-accent-secondary/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-accent-secondary transition-colors hover:bg-accent-secondary/20"
            >
              Zoom Fullscreen
            </button>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
            <Image
              src={current.src}
              alt={current.alt}
              width={1280}
              height={720}
              className="h-full w-full object-cover"
            />

            {showHotspots &&
              current.hotspots.map((spot, idx) => {
                const isSpotActive = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                    aria-label={`Inspect ${spot.label}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold shadow-lg transition-transform duration-150 hover:scale-110 ${
                      isSpotActive
                        ? "z-20 border-white bg-accent-primary text-bg-primary"
                        : "z-10 border-accent-secondary/80 bg-bg-primary/90 text-accent-secondary"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
          </div>
        </div>

        {/* Right Inspector Details */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-bg-secondary p-5 lg:col-span-4">
          <div>
            <span className={`font-mono text-[11px] font-bold tracking-widest ${current.badgeClass}`}>
              {current.subtitle.toUpperCase()}
            </span>
            <h3 className="mt-1.5 font-display text-xl font-bold text-text-primary">
              {current.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
              {current.description}
            </p>

            {/* Hotspot Inspector List */}
            <div className="mt-5 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                Interactive Callouts
              </div>
              {current.hotspots.map((spot, idx) => {
                const active = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    className={`w-full rounded-xl border p-3 text-left transition-colors duration-150 ${
                      active
                        ? "border-accent-primary/60 bg-bg-elevated"
                        : "border-white/10 bg-bg-primary/60 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                          active
                            ? "bg-accent-primary text-bg-primary"
                            : "bg-white/10 text-accent-secondary"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-xs font-semibold text-text-primary">{spot.label}</span>
                    </div>
                    {active && (
                      <p className="mt-1.5 pl-7 text-xs leading-5 text-text-muted">{spot.detail}</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border-t border-white/10 pt-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Source Modules Analyzed
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {current.modules.map((mod) => (
                <code
                  key={mod}
                  className="rounded-md border border-white/10 bg-bg-primary px-2 py-1 font-mono text-[11px] text-accent-secondary"
                >
                  {mod}
                </code>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl rounded-2xl border border-accent-primary/35 bg-bg-secondary p-3 shadow-2xl"
          >
            <div className="mb-2.5 flex items-center justify-between px-2">
              <span className="font-mono text-xs text-accent-secondary">
                {current.index} {"//"} {current.title}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepSnapshot(-1)}
                  className="rounded-lg border border-white/15 bg-bg-primary px-2.5 py-1 font-mono text-xs text-text-primary"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  onClick={() => stepSnapshot(1)}
                  className="rounded-lg border border-white/15 bg-bg-primary px-2.5 py-1 font-mono text-xs text-text-primary"
                >
                  &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="rounded-lg border border-white/15 bg-bg-primary px-3 py-1 font-mono text-xs text-text-primary hover:border-accent-primary/60"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
              <Image
                src={current.src}
                alt={current.alt}
                width={1920}
                height={1080}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
