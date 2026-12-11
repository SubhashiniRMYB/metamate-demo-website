"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_CHAPTERS } from "@/data/metamateContent";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-bg-primary/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3.5">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:rounded-lg"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src="/brand/chaos-logo.jpg"
            alt="CHAOS.EXE emblem — Turning Chaos into Code"
            width={44}
            height={44}
            priority
            className="h-11 w-11 shrink-0 rounded-xl border border-accent-primary/35 object-cover"
          />
          <span className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-text-primary transition-colors group-hover:text-accent-primary">
              METAMATE
            </span>
            <span className="font-mono text-xs text-text-muted">
              (Our journey · CHAOS.EXE)
            </span>
          </span>
        </Link>

        {/* Desktop 4-page structured navigation */}
        <nav
          aria-label="Primary chapter navigation"
          className="hidden items-center gap-2 lg:flex"
        >
          {NAV_CHAPTERS.map((chapter) => {
            const active =
              chapter.href === "/"
                ? pathname === "/"
                : pathname.startsWith(chapter.href);

            return (
              <Link
                key={chapter.href}
                href={chapter.href}
                aria-current={active ? "page" : undefined}
                className={`group flex min-h-12 flex-col justify-center rounded-xl border px-4 py-2 transition-colors duration-200 ${
                  active
                    ? "border-accent-primary/50 bg-bg-secondary text-text-primary"
                    : "border-transparent text-text-muted hover:border-white/10 hover:bg-bg-secondary/60 hover:text-text-primary"
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-semibold tracking-tight">
                  <span className="font-mono text-xs text-accent-primary tabular-nums">
                    {chapter.number}.
                  </span>
                  <span>{chapter.label}</span>
                </span>
                <span className="text-[11px] leading-tight text-text-muted">
                  {chapter.subtitle}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button (>= 48x48 touch target) */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-chapter-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-12 min-w-12 items-center justify-center rounded-xl border border-white/15 bg-bg-secondary px-4 text-sm font-medium text-text-primary transition-colors hover:border-accent-primary/50 lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-chapter-nav"
          aria-label="Mobile chapter navigation"
          className="border-t border-white/10 bg-bg-secondary px-6 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_CHAPTERS.map((chapter) => {
              const active =
                chapter.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(chapter.href);
              return (
                <li key={chapter.href}>
                  <Link
                    href={chapter.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-12 flex-col justify-center rounded-xl border px-4 py-3 transition-colors ${
                      active
                        ? "border-accent-primary/50 bg-bg-elevated text-text-primary"
                        : "border-white/5 bg-bg-primary/50 text-text-muted hover:border-white/15 hover:text-text-primary"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <span className="font-mono text-xs text-accent-primary tabular-nums">
                        {chapter.number}.
                      </span>
                      <span>{chapter.label}</span>
                    </span>
                    <span className="mt-0.5 text-xs text-text-muted">
                      {chapter.subtitle}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
