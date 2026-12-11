"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CapabilitiesHub } from "./CapabilitiesHub";
import { ChaosToCodeLab } from "./ChaosToCodeLab";
import {
  DEMO_PRODUCTS,
  DemoLauncherModal,
  type DemoProduct,
} from "./DemoLauncherModal";
import { ProductSnapshotsGallery } from "./ProductSnapshotsGallery";
import { Reveal } from "./Reveal";

const ROTATING_WORDS = [
  "Production Code",
  "Autonomous Demos",
  "Resilient Pipelines",
  "Zero-Lag Systems",
];

const NAV_ITEMS = [
  { label: "Intro Video", href: "#intro-video" },
  { label: "Chaos Lab", href: "#chaos-lab" },
  { label: "Snapshots", href: "#snapshots" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Modules", href: "#modules" },
] as const;

export function ChaosLandingClient() {
  const [scrolled, setScrolled] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<DemoProduct | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setWordIndex((i) => (i + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#05070d] text-[#f3f6fc]">
      {/* Sticky Cyber Navbar */}
      <header
        className={`sticky top-0 z-30 border-b transition-colors duration-200 ${
          scrolled
            ? "border-[#00f0ff]/20 bg-[#05070d]/85 backdrop-blur-md"
            : "border-white/5 bg-[#05070d]/70 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-6">
          <a href="#top" className="group flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-[#00f0ff]/45 bg-black shadow-[0_0_20px_rgba(0,240,255,0.2)] transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/brand/chaos-logo.jpg"
                alt="CHAOS.EXE Logo"
                width={40}
                height={40}
                priority
                className="h-full w-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-[family-name:var(--font-display)] text-base font-bold tracking-wider text-white">
                CHAOS<span className="text-[#00f0ff]">.EXE</span>
              </span>
              <span className="hidden font-mono text-[10px] tracking-[0.16em] text-slate-400 sm:block">
                [ TURNING CHAOS INTO CODE ]
              </span>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-xs uppercase tracking-wider text-slate-300 transition-colors duration-150 hover:text-[#00f0ff]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#00f0ff]/50 bg-[#00f0ff]/12 px-4 py-2 font-mono text-xs font-semibold text-[#00f0ff] transition-all duration-150 hover:bg-[#00f0ff] hover:text-black active:scale-95"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#22ff88]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22ff88]" />
            </span>
            Launch Demo
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section with Logo Identity + Video Showcase */}
        <section
          id="intro-video"
          className="cyber-grid relative overflow-hidden pb-20 pt-12 sm:pt-16 lg:py-20"
        >
          {/* Ambient radial glow (GPU static layer, no heavy blur repaints) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.14),rgba(255,42,133,0.06)_45%,transparent_70%)]"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Brand Identity */}
            <div className="lg:col-span-6">
              <div className="animate-hero-enter inline-flex items-center gap-2.5 rounded-full border border-[#00f0ff]/30 bg-[#0b101b]/90 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.15em] text-[#00f0ff]">
                <span className="h-2 w-2 rounded-full bg-[#22ff88]" />
                <span>—[ TURNING CHAOS INTO CODE ]—</span>
              </div>

              <h1 className="animate-hero-enter-delay-1 mt-6 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                Engineering{" "}
                <span
                  key={wordIndex}
                  className="animate-word-swap block bg-gradient-to-r from-[#00f0ff] via-[#ff2a85] to-[#22ff88] bg-clip-text text-transparent"
                >
                  {ROTATING_WORDS[wordIndex]}
                </span>
              </h1>

              <p className="animate-hero-enter-delay-2 mt-5 max-w-xl text-base leading-7 text-slate-300">
                Built for speed, stability after deployment, and live human-in-the-loop
                interaction. Explore our real-time compiler, modular architecture, and
                MetaMate-powered live demo workflows.
              </p>

              <div className="animate-hero-enter-delay-2 mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#chaos-lab"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#22ff88] px-6 text-sm font-bold text-black shadow-[0_10px_30px_rgba(0,240,255,0.28)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
                >
                  Try Interactive Lab <span>&rarr;</span>
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition-all duration-150 hover:border-[#ff2a85]/70 hover:bg-[#ff2a85]/10"
                >
                  Book Live Demo
                </button>
              </div>

              {/* Compact Brand Badge + Telemetry Strip */}
              <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b101b] p-2 pr-4">
                  <Image
                    src="/brand/chaos-logo.jpg"
                    alt="CHAOS.EXE brand mark"
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                  <div>
                    <div className="font-mono text-xs font-bold text-white">CHAOS.EXE</div>
                    <div className="font-mono text-[11px] text-[#22ff88]">&lt;/&gt; 60fps Ready</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs sm:gap-6">
                  <div>
                    <div className="font-mono text-slate-400">MOTION ENGINE</div>
                    <div className="mt-0.5 font-mono font-semibold text-white">
                      GPU 150–320ms
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-slate-400">HOST RELIABILITY</div>
                    <div className="mt-0.5 font-mono font-semibold text-[#00f0ff]">
                      Zero Layout Shift
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Brand Visual Card */}
            <div className="lg:col-span-6">
              <div className="animate-hero-enter-delay-1 flex justify-center">
                <Image
                  src="/brand/chaos-logo.jpg"
                  alt="CHAOS.EXE — Turning Chaos Into Code"
                  width={460}
                  height={460}
                  className="rounded-2xl border border-[#00f0ff]/30 bg-black object-cover shadow-[0_20px_70px_-20px_rgba(0,240,255,0.25)]"
                />
              </div>
            </div>
          </div>

          <div className="beam-line mx-auto mt-14 h-px max-w-6xl bg-white/10" />
        </section>

        {/* Interactive Compiler Section */}
        <Reveal>
          <ChaosToCodeLab />
        </Reveal>

        {/* Product UI Snapshots Gallery */}
        <Reveal>
          <ProductSnapshotsGallery />
        </Reveal>

        {/* Interactive Capabilities Tabs */}
        <Reveal>
          <CapabilitiesHub />
        </Reveal>

        {/* Interactive Modules & Brand Card */}
        <section id="modules" className="border-t border-white/10 bg-[#070b14] py-20">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <div className="mb-10 grid items-center gap-8 rounded-2xl border border-[#00f0ff]/25 bg-gradient-to-br from-[#0c1424] to-[#060911] p-6 sm:p-8 lg:grid-cols-12">
                <div className="flex justify-center lg:col-span-4">
                  <div className="animate-float-smooth relative overflow-hidden rounded-2xl border border-[#00f0ff]/40 bg-black p-2 shadow-[0_20px_60px_rgba(0,240,255,0.22)]">
                    <Image
                      src="/brand/chaos-logo.jpg"
                      alt="CHAOS.EXE Official Logo — Turning Chaos Into Code"
                      width={260}
                      height={260}
                      className="h-auto w-56 rounded-xl object-cover sm:w-64"
                    />
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#22ff88]">
                    [ CORE PLATFORM MODULES ]
                  </span>
                  <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                    Pick a module to launch an interactive demo
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                    Every module integrates directly with the MetaMate live demo engine documented in
                    this workspace—click any card below to test the booking and instant-launch flow.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {DEMO_PRODUCTS.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="chaos-card flex flex-col justify-between rounded-xl border border-white/10 bg-[#05070d]/90 p-4 text-left"
                      >
                        <div>
                          <span
                            style={{ color: product.accent }}
                            className="font-mono text-[10px] font-bold tracking-widest"
                          >
                            {product.tag}
                          </span>
                          <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-bold text-white">
                            {product.name}
                          </h3>
                          <p className="mt-1.5 text-xs leading-5 text-slate-400">
                            {product.description}
                          </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#00f0ff]">
                          Launch Module <span>&rarr;</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-3">
            <Image
              src="/brand/chaos-logo.jpg"
              alt="CHAOS.EXE"
              width={28}
              height={28}
              className="h-7 w-7 rounded-md border border-white/15 object-cover"
            />
            <span className="font-mono font-semibold text-white">CHAOS.EXE</span>
            <span className="hidden font-mono text-[#00f0ff] sm:inline">
              —[ TURNING CHAOS INTO CODE ]—
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono">
            <a href="#intro-video" className="hover:text-[#00f0ff]">
              Video
            </a>
            <a href="#chaos-lab" className="hover:text-[#00f0ff]">
              Lab
            </a>
            <a href="#snapshots" className="hover:text-[#00f0ff]">
              Snapshots
            </a>
            <a href="#capabilities" className="hover:text-[#00f0ff]">
              Architecture
            </a>
            <a href="#top" className="text-white hover:text-[#22ff88]">
              Top &uarr;
            </a>
          </div>
        </div>
      </footer>

      <DemoLauncherModal
        drawerOpen={drawerOpen}
        onDrawerOpenChange={setDrawerOpen}
        selectedProduct={selectedProduct}
        onSelectProduct={setSelectedProduct}
      />
    </div>
  );
}
