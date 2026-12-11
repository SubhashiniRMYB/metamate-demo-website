"use client";

import { usePathname } from "next/navigation";
import { type ReactNode } from "react";

/**
 * Persistent full-viewport video backdrop mounted in RootLayout.
 * Uses `object-contain` + soft radial edge fade so the 16:9 intro video
 * stays uncropped/unzoomed and plays continuously behind and between pages.
 */
export function PageVideoBackdrop() {
  const pathname = usePathname();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden bg-[#0a0c12]"
    >
      <video
        className="h-full w-full max-h-[82vh] max-w-[88vw] object-contain opacity-55 saturate-110 [mask-image:radial-gradient(ellipse_at_center,black_58%,transparent_100%)]"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/brand/chaos-logo.jpg"
      >
        <source src="/brand/chaos-intro.mp4" type="video/mp4" />
      </video>

      {/* Scrim dips briefly on each navigation so the video bridges between pages */}
      <div
        key={`scrim-${pathname}`}
        className="page-bridge-scrim absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/85 to-bg-primary"
      />

      {/* Crisp top route-transition beam */}
      <div
        key={`beam-${pathname}`}
        className="page-route-beam fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-accent-secondary via-accent-primary to-emerald-400"
      />
    </div>
  );
}

/**
 * Lightweight GPU-composited content transition between App Router pages.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="page-content-enter flex flex-1 flex-col">
      {children}
    </div>
  );
}
