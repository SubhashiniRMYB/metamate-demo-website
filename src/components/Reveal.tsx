"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Reliable scroll-reveal wrapper:
 * - Renders visible by default during SSR so hosted pages never get stuck invisible.
 * - Only animates elements that mount below the current viewport fold, with a safety fallback.
 */
export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    // Elements already in or above the viewport stay visible immediately.
    if (rect.top <= window.innerHeight * 0.92) return;

    setHidden(true);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHidden(false);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);

    // Safety fallback so content is never left hidden even if scroll events stall.
    const safetyTimer = window.setTimeout(() => {
      setHidden(false);
      observer.disconnect();
    }, 1800);

    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-item ${hidden ? "reveal-hidden" : "reveal-visible"} ${className}`}
    >
      {children}
    </div>
  );
}
