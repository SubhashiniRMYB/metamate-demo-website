"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export interface DemoProduct {
  id: string;
  name: string;
  tag: string;
  description: string;
  accent: string;
}

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: "chaos-core",
    name: "CHAOS.EXE Core",
    tag: "CODE COMPILER",
    description:
      "Turn messy workflows, unverified scripts, and legacy bottlenecks into typed, tested, deploy-ready code.",
    accent: "#00f0ff",
  },
  {
    id: "metamate-guide",
    name: "MetaMate Live Guide",
    tag: "AI VOICE DEMO",
    description:
      "Autonomous video-call demo guide that shares its browser screen, tours your app, and handles live spoken Q&A.",
    accent: "#22ff88",
  },
  {
    id: "ops-console",
    name: "Ops & Calendar Hub",
    tag: "SCHEDULING + SMTP",
    description:
      "Team role routing, timezone-aware demo slots, calendar ICS invites, and live process logs in one console.",
    accent: "#ff2a85",
  },
];

interface DemoLauncherModalProps {
  drawerOpen: boolean;
  onDrawerOpenChange: (open: boolean) => void;
  selectedProduct: DemoProduct | null;
  onSelectProduct: (product: DemoProduct | null) => void;
}

const SLOTS = ["09:30", "10:00", "11:30", "14:00", "15:30", "16:30", "17:00"];
const TAKEN_SLOTS = new Set(["10:00", "15:30"]);

export function DemoLauncherModal({
  drawerOpen,
  onDrawerOpenChange,
  selectedProduct,
  onSelectProduct,
}: DemoLauncherModalProps) {
  const [step, setStep] = useState<"choose" | "now" | "later" | "done">("choose");
  const [modeResult, setModeResult] = useState<"now" | "later">("now");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [minDate, setMinDate] = useState("");
  const [date, setDate] = useState("");
  const [pickedSlot, setPickedSlot] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [tzName, setTzName] = useState("UTC");

  const openLaterStep = () => {
    const today = new Date().toISOString().split("T")[0];
    setMinDate(today);
    setDate((prev) => prev || today);
    try {
      setTzName(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
    } catch {
      setTzName("UTC");
    }
    setStep("later");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onDrawerOpenChange(false);
        onSelectProduct(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDrawerOpenChange, onSelectProduct]);

  const openModalFor = (product: DemoProduct) => {
    onDrawerOpenChange(false);
    onSelectProduct(product);
    setStep("choose");
    setError("");
    setPickedSlot("");
  };

  const closeModal = () => {
    onSelectProduct(null);
    setError("");
  };

  const handleNowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Enter a valid work email address.");
      return;
    }
    setError("");
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setModeResult("now");
      setStep("done");
    }, 450);
  };

  const handleLaterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Enter at least one valid email address.");
      return;
    }
    if (!pickedSlot) {
      setError("Pick an available time slot.");
      return;
    }
    setError("");
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setModeResult("later");
      setStep("done");
    }, 450);
  };

  return (
    <>
      {/* Floating Bottom-Right Launcher Pill */}
      <button
        type="button"
        onClick={() => onDrawerOpenChange(!drawerOpen)}
        aria-label="Open CHAOS.EXE live demo launcher"
        className={`fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full border border-[#00f0ff]/45 bg-[#0a1120]/95 py-2 pl-2.5 pr-5 text-left shadow-[0_14px_40px_rgba(0,240,255,0.28)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00f0ff] ${
          drawerOpen ? "pointer-events-none scale-90 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#00f0ff]/40 bg-black">
          <Image
            src="/brand/chaos-logo.jpg"
            alt="CHAOS.EXE"
            width={40}
            height={40}
            className="h-full w-full object-cover"
          />
          <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border border-black bg-[#22ff88]" />
        </span>
        <span>
          <span className="block text-sm font-bold text-white">Live Demo</span>
          <span className="block font-mono text-[10px] text-[#00f0ff]">CHAOS.EXE ONLINE</span>
        </span>
      </button>

      {/* Slide-Up Product Drawer */}
      <div
        role="dialog"
        aria-label="CHAOS.EXE Product Picker"
        className={`fixed bottom-6 right-6 z-40 flex max-h-[calc(100vh-48px)] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-[#00f0ff]/35 bg-[#090e1a] shadow-[0_24px_80px_rgba(0,0,0,0.75)] transition-all duration-200 ${
          drawerOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-95 opacity-0"
        }`}
      >
        <div className="relative border-b border-white/10 bg-gradient-to-br from-[#0e1930] to-[#060911] p-5">
          <button
            type="button"
            onClick={() => onDrawerOpenChange(false)}
            aria-label="Close launcher"
            className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full text-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            &times;
          </button>
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-xl border border-[#00f0ff]/40 bg-black">
              <Image
                src="/brand/chaos-logo.jpg"
                alt="CHAOS.EXE logo"
                width={44}
                height={44}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                CHAOS.EXE Guide
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#22ff88]">
                <span className="h-2 w-2 rounded-full bg-[#22ff88]" />
                Interactive Mode Ready
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-300">
            Select a module to start an instant walkthrough or schedule a live team session.
          </p>
        </div>

        <div className="space-y-2.5 overflow-y-auto p-4">
          {DEMO_PRODUCTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => openModalFor(p)}
              className="group flex w-full items-center gap-3 rounded-xl border border-white/10 bg-[#0d1424] p-3.5 text-left transition-all duration-150 hover:border-[#00f0ff]/55 hover:bg-[#111b30]"
            >
              <span
                style={{ borderColor: `${p.accent}55`, color: p.accent }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-black/50 font-mono text-xs font-bold"
              >
                {p.name.slice(0, 2).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-white">{p.name}</span>
                <span className="block truncate text-xs text-slate-400">{p.description}</span>
              </span>
              <span className="text-slate-500 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#00f0ff]">
                &rarr;
              </span>
            </button>
          ))}
        </div>

        <div className="border-t border-white/10 bg-[#060911] px-4 py-2.5 text-center font-mono text-[11px] text-slate-400">
          Runs in browser &middot; Zero install
        </div>
      </div>

      {/* Multi-Step Interactive Booking Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Live demo for ${selectedProduct.name}`}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#00f0ff]/35 bg-[#0a101d] shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
          >
            <div className="relative flex items-start gap-3.5 border-b border-white/10 bg-[#070b14] p-5">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#00f0ff]/40 bg-black">
                <Image
                  src="/brand/chaos-logo.jpg"
                  alt="CHAOS.EXE"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pr-8">
                <span className="font-mono text-[10px] tracking-widest text-[#00f0ff]">
                  LIVE SESSION // {selectedProduct.tag}
                </span>
                <h3 className="mt-0.5 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  {selectedProduct.name}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  {selectedProduct.description}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-xl text-slate-400 hover:bg-white/10 hover:text-white"
              >
                &times;
              </button>
            </div>

            <div className="p-5">
              {step === "choose" && (
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setStep("now")}
                      className="rounded-xl border border-[#00f0ff]/35 bg-[#00f0ff]/8 p-4 text-left transition-all duration-150 hover:border-[#00f0ff] hover:bg-[#00f0ff]/14"
                    >
                      <div className="font-mono text-xs font-bold text-[#00f0ff]">CONNECT NOW</div>
                      <div className="mt-1 text-sm font-semibold text-white">
                        Instant Sandbox Call
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        Spin up a guided session in ~60 seconds.
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={openLaterStep}
                      className="rounded-xl border border-white/15 bg-white/[0.03] p-4 text-left transition-all duration-150 hover:border-[#ff2a85]/60 hover:bg-[#ff2a85]/10"
                    >
                      <div className="font-mono text-xs font-bold text-[#ff2a85]">SCHEDULE</div>
                      <div className="mt-1 text-sm font-semibold text-white">
                        Pick a Future Slot
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        Reserve a time in {tzName} &amp; invite your team.
                      </p>
                    </button>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#05070d] p-3.5 text-xs leading-5 text-slate-300">
                    <span className="font-mono font-semibold text-[#22ff88]">[HOW IT WORKS]</span>{" "}
                    CHAOS.EXE &amp; MetaMate launch a live shared Chromium session, walk through key
                    workflows, and answer spoken questions in real time.
                  </div>
                </div>
              )}

              {step === "now" && (
                <form onSubmit={handleNowSubmit} className="space-y-3.5">
                  <div>
                    <label className="mb-1.5 block font-mono text-xs text-slate-300">
                      Your name
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full rounded-xl border border-white/15 bg-[#05070d] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00f0ff]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs text-slate-300">
                      Work email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-white/15 bg-[#05070d] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00f0ff]"
                    />
                  </div>
                  {error && (
                    <div className="rounded-lg border border-[#ff2a85]/40 bg-[#ff2a85]/10 px-3 py-2 text-xs text-[#ff8ab8]">
                      {error}
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setStep("choose");
                      }}
                      className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="rounded-xl bg-[#00f0ff] px-5 py-2.5 text-xs font-bold text-black transition-all hover:brightness-110 disabled:opacity-60"
                    >
                      {submitting ? "Initializing..." : "Launch Session"}
                    </button>
                  </div>
                </form>
              )}

              {step === "later" && (
                <form onSubmit={handleLaterSubmit} className="space-y-3.5">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono text-xs text-slate-300">
                        Your name
                      </label>
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="w-full rounded-xl border border-white/15 bg-[#05070d] px-3 py-2 text-sm text-white outline-none focus:border-[#00f0ff]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono text-xs text-slate-300">Day</label>
                      <input
                        type="date"
                        min={minDate}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#05070d] px-3 py-2 text-sm text-white outline-none focus:border-[#00f0ff]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs text-slate-300">
                      Work email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-white/15 bg-[#05070d] px-3 py-2 text-sm text-white outline-none focus:border-[#00f0ff]"
                    />
                  </div>
                  <div>
                    <div className="mb-1.5 flex items-center justify-between font-mono text-xs text-slate-300">
                      <span>Time slots</span>
                      <span className="text-[11px] text-slate-500">{tzName}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {SLOTS.map((slot) => {
                        const taken = TAKEN_SLOTS.has(slot);
                        const active = pickedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={taken}
                            onClick={() => setPickedSlot(slot)}
                            className={`rounded-lg border py-2 font-mono text-xs font-semibold transition-all ${
                              taken
                                ? "cursor-not-allowed border-white/5 bg-white/[0.02] text-slate-600 line-through"
                                : active
                                  ? "border-[#00f0ff] bg-[#00f0ff] text-black"
                                  : "border-[#00f0ff]/30 bg-[#05070d] text-[#00f0ff] hover:bg-[#00f0ff]/10"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {error && (
                    <div className="rounded-lg border border-[#ff2a85]/40 bg-[#ff2a85]/10 px-3 py-2 text-xs text-[#ff8ab8]">
                      {error}
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setStep("choose");
                      }}
                      className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="rounded-xl bg-[#00f0ff] px-5 py-2.5 text-xs font-bold text-black transition-all hover:brightness-110 disabled:opacity-60"
                    >
                      {submitting ? "Booking..." : "Confirm Slot"}
                    </button>
                  </div>
                </form>
              )}

              {step === "done" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 rounded-xl border border-[#22ff88]/35 bg-[#22ff88]/10 p-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#22ff88] font-bold text-black">
                      ✓
                    </span>
                    <div>
                      <div className="text-sm font-bold text-white">
                        {modeResult === "now"
                          ? "Demo environment queued!"
                          : "Session reserved!"}
                      </div>
                      <div className="font-mono text-xs text-[#22ff88]">
                        {modeResult === "now"
                          ? `Ready for ${name || email} · ${selectedProduct.name}`
                          : `${date} at ${pickedSlot} (${tzName})`}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs leading-5 text-slate-300">
                    Confirmation details prepared for <strong className="text-white">{email}</strong>.
                    Connect this UI to your FastAPI `/api/demos/*` endpoints (see{" "}
                    <code className="rounded bg-white/10 px-1 py-0.5 font-mono">PRODUCT_DOC.md</code>
                    ) to dispatch live LiveKit rooms &amp; SMTP invites.
                  </p>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
