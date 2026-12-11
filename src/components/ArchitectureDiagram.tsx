import { StatusBadge } from "./StatusBadge";

export function ArchitectureDiagram() {
  return (
    <div
      aria-label="MetaMate technical system architecture"
      className="rounded-2xl border border-white/10 bg-bg-secondary p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">
            System Topology
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-text-primary">
            MetaMate Module Map
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status="implemented" />
          <StatusBadge status="experimental" />
          <StatusBadge status="planned" />
        </div>
      </div>

      {/* Layer 1 */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-emerald-400/25 bg-bg-primary/70 p-4">
          <span className="font-mono text-xs font-semibold text-emerald-300">
            01 · DEMO CONSOLE
          </span>
          <h4 className="mt-1.5 font-display text-base font-bold text-text-primary">
            Portal &amp; Admin UI
          </h4>
          <p className="mt-1 text-xs text-text-muted">
            Instant Connect Now, Slot Picker, and 4-tab Admin Console.
          </p>
        </div>

        <div className="rounded-xl border border-emerald-400/25 bg-bg-primary/70 p-4">
          <span className="font-mono text-xs font-semibold text-emerald-300">
            02 · FASTAPI &amp; SQLITE
          </span>
          <h4 className="mt-1.5 font-display text-base font-bold text-text-primary">
            Orchestration &amp; Scheduler
          </h4>
          <p className="mt-1 text-xs text-text-muted">
            REST API, 6-table DB, 10s runner, JWT minting, .ics mail.
          </p>
        </div>

        <div className="rounded-xl border border-accent-secondary/30 bg-bg-primary/70 p-4">
          <span className="font-mono text-xs font-semibold text-emerald-300">
            03 · LIVEKIT WEBRTC
          </span>
          <h4 className="mt-1.5 font-display text-base font-bold text-text-primary">
            Shared Browser Video Room
          </h4>
          <p className="mt-1 text-xs text-text-muted">
            Unites Prospect, MetaMate, and Human Specialists live.
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="my-3 hidden items-center justify-around font-mono text-xs text-accent-primary md:flex"
      >
        <span>↓ Booking API</span>
        <span>↓ Process Spawn</span>
        <span>↕ 24 kHz Voice + 10 FPS Screen</span>
      </div>

      {/* Layer 2 */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-emerald-400/25 bg-bg-elevated p-4">
          <span className="font-mono text-xs font-semibold text-emerald-300">
            04 · VOICE AGENT
          </span>
          <h4 className="mt-1.5 font-display text-base font-bold text-text-primary">
            `voice_agent.py`
          </h4>
          <p className="mt-1 text-xs text-text-muted">
            Silero VAD, Whisper/Vosk STT, Kokoro TTS, Gemini → NVIDIA chain.
          </p>
        </div>

        <div className="rounded-xl border border-emerald-400/25 bg-bg-elevated p-4">
          <span className="font-mono text-xs font-semibold text-emerald-300">
            05 · PLAYWRIGHT BROWSER
          </span>
          <h4 className="mt-1.5 font-display text-base font-bold text-text-primary">
            `browser.py`
          </h4>
          <p className="mt-1 text-xs text-text-muted">
            1280×800 live clicks, #ff3b6b highlights, read-only guardrails.
          </p>
        </div>

        <div className="rounded-xl border border-emerald-400/25 bg-bg-elevated p-4">
          <span className="font-mono text-xs font-semibold text-emerald-300">
            06 · PRODUCT CONTEXT
          </span>
          <h4 className="mt-1.5 font-display text-base font-bold text-text-primary">
            `product_brief.py`
          </h4>
          <p className="mt-1 text-xs text-text-muted">
            Crawls public pages or 6 app screens into cached briefs.
          </p>
        </div>
      </div>

      {/* Layer 3 */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-accent-secondary/35 bg-bg-primary/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-accent-secondary">
              07 · HUMAN ORCHESTRATION
            </span>
            <StatusBadge status="experimental" />
          </div>
          <h4 className="mt-2 font-display text-base font-bold text-text-primary">
            Role Invites &amp; Mid-Call Handoff
          </h4>
          <p className="mt-1 text-xs text-text-muted">
            Live: auto-invites BA, Sales, Dev, QA. Experimental: dynamic in-call escalation cues.
          </p>
        </div>

        <div className="rounded-xl border border-accent-primary/35 bg-bg-primary/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-accent-primary">
              08 · ANALYTICS &amp; SYNC
            </span>
            <StatusBadge status="planned" />
          </div>
          <h4 className="mt-2 font-display text-base font-bold text-text-primary">
            Post-Demo Insights &amp; OAuth Calendars
          </h4>
          <p className="mt-1 text-xs text-text-muted">
            Proposed roadmap only—not yet active in the current build.
          </p>
        </div>
      </div>
    </div>
  );
}
