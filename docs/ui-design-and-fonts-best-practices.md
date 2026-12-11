# UI Design & Typography Best Practices Guide

> **Research Scope:** Synthesized from 15 web research queries across modern UI design systems (Material Design 3, Apple HIG, IBM Carbon, Microsoft Fluent 2, Atlassian, Shopify Polaris, shadcn/ui, Radix, Untitled UI), SaaS & product benchmarks (Linear, Vercel, Stripe, Notion, Mintlify, ReadMe), accessibility standards (WCAG 2.2), and Next.js + Tailwind CSS v4 font engineering practices.

---

## Table of Contents

1. [Catalog of 22 UI Design Outputs & Font Systems](#1-catalog-of-22-ui-design-outputs--font-systems)
   - [SaaS, Developer Tools & AI Products](#11-saas-developer-tools--ai-products)
   - [Mobile Apps (Fintech, Luxury, Healthcare, DTC)](#12-mobile-apps-fintech-luxury-healthcare-dtc)
   - [Documentation, Knowledge Bases & Editorial](#13-documentation-knowledge-bases--editorial)
   - [Creative Agency, Web3 & Gaming UI](#14-creative-agency-web3--gaming-ui)
   - [Accessible & Dyslexia-Friendly Analytics / EdTech](#15-accessible--dyslexia-friendly-analytics--edtech)
   - [Enterprise Design Systems](#16-enterprise-design-systems)
2. [Visual Layout & Architectural Styles](#2-visual-layout--architectural-styles)
3. [Typography Engineering Rules & Metrics](#3-typography-engineering-rules--metrics)
4. [Layout, Grid, Color & Dark Mode Standards](#4-layout-grid-color--dark-mode-standards)
5. [Accessibility (WCAG 2.2) & Micro-Interactions](#5-accessibility-wcag-22--micro-interactions)
6. [AI-Native & Data-Dense Dashboard Patterns](#6-ai-native--data-dense-dashboard-patterns)
7. [Implementation Blueprint: Next.js & Tailwind CSS v4](#7-implementation-blueprint-nextjs--tailwind-css-v4)
8. [Pre-Ship UI & Typography Checklist](#8-pre-ship-ui--typography-checklist)

---

## 1. Catalog of 22 UI Design Outputs & Font Systems

Each output below pairs a concrete **UI archetype** with its researched **font system**, **typographic treatment**, **visual characteristics**, and **best-fit use cases**.

### Quick Index Matrix

| # | UI Design Output / Archetype | Primary / Heading Font | Body / UI Font | Mono / Accent | Core Aesthetic |
|---|---|---|---|---|---|
| 1 | **High-Performance SaaS Tool (Linear Style)** | `Inter` (Bold/ExtraBold, `-0.03em`) | `Inter` (Regular/Medium) | `JetBrains Mono` / `Fira Code` | Sleek, dark-mode, authoritative |
| 2 | **Developer Platform & AI Infra (Vercel Style)** | `Geist` (600–800, tight tracking) | `Geist` (400–500) | `Geist Mono` | Ultra-clean, technical, sharp |
| 3 | **Collaborative & Consumer SaaS** | `Plus Jakarta Sans` | `Inter` | `JetBrains Mono` | Warm geometric, friendly, modern |
| 4 | **AI-Native Design-Engineering Landing** | `Instrument Serif` (often italic) | `Inter` or `Geist` | `Geist Mono` | Editorial, high-contrast, bespoke |
| 5 | **Fintech & Crypto Wallet Mobile UI** | `Space Grotesk` (Bold) | `DM Sans` | Tabular figures | Futuristic, trustworthy, sharp |
| 6 | **Luxury & Fashion E-Commerce Mobile UI** | `Syne` (Medium/Bold) | `Outfit` | — | Wide editorial, high-fashion, premium |
| 7 | **Healthcare & Telehealth Mobile UI** | `Outfit` | `DM Sans` | — | Empathetic, warm, crystal-clear |
| 8 | **Trend-Forward DTC E-Commerce UI** | `Space Grotesk` | `Outfit` | — | Blocky, Gen-Z/millennial, punchy |
| 9 | **Developer Docs & API Hub (Mintlify/ReadMe)** | `Manrope` (Bold/SemiBold) | `Source Serif 4` | `JetBrains Mono` | Authoritative, low eye-fatigue |
| 10 | **Internal Team Wiki & Handbook (Notion-Inspired)** | `Manrope` (Medium/Bold) | `Lora` | `JetBrains Mono` | Literary warmth, digital garden |
| 11 | **Magazine-for-Developers Editorial UI** | `Lora` or `Source Serif 4` | `Manrope` | `Geist Mono` | Reversed serif-header editorial |
| 12 | **Web3 Venture & Digital Studio Agency** | `Clash Display` | `Satoshi` | — | Edgy, high-impact, sleek crypto |
| 13 | **Neo-Brutalist Creative Portfolio** | `Bricolage Grotesque` | `Sora` | — | Raw, ink-traps, unblurred shadows |
| 14 | **Sci-Fi / Gaming HUD & Metaverse Hub** | `Chakra Petch` | `Sora` or `Satoshi` | `Chakra Petch` | Cyberpunk, squared-off corners |
| 15 | **Travel & Enterprise Analytics Dashboard** | `Lexend` (SemiBold/Bold) | `Work Sans` (Regular/Medium) | Tabular nums | High reading fluency, calm density |
| 16 | **Student & Educator EdTech Platform** | `Lexend` (Bold) | `Nunito` (Regular/SemiBold) | — | Soft rounded terminals, welcoming |
| 17 | **Barrier-Free / Dyslexia-First UI** | `Atkinson Hyperlegible` (or `Poppins`) | `Atkinson Hyperlegible` | — | Eliminates `I`/`l`/`1` ambiguity |
| 18 | **Cross-Platform Consumer App (Material 3)** | `Roboto` / Brand Display | `Roboto` | System Mono | Adaptive, 15-tier semantic scale |
| 19 | **Native Apple App (Apple HIG)** | `SF Pro` / `New York` | `SF Pro` / `SF Compact` | `SF Mono` | Dynamic Type, optical fidelity |
| 20 | **Enterprise Cloud Console (IBM Carbon)** | `IBM Plex Sans` / `Serif` | `IBM Plex Sans` | `IBM Plex Mono` | Productive vs. Expressive scales |
| 21 | **Cross-OS Productivity App (Fluent 2)** | `Segoe UI Variable` | `Segoe UI Variable` | System Mono | Weight + Optical Size (`opsz`) axes |
| 22 | **Enterprise Issue Tracker (Atlassian)** | `Charlie Sans` (brand) / `Atlassian Sans` (UI) | `Atlassian Sans` | `Atlassian Mono` | Minor-third (`1.2x`) scale, tweaked glyphs |

---

### 1.1 SaaS, Developer Tools & AI Products

#### Output 1: High-Performance SaaS Tool UI (The Linear Look)
- **Fonts:** `Inter` (Headings at Bold/ExtraBold with tight `-0.03em` tracking; Body/UI at 400–500, `14px–16px`) + `JetBrains Mono` or `Fira Code` (badges, keyboard shortcuts, code).
- **UI Characteristics:** Dark-mode-first neutral palette with a single high-contrast accent, subtle `1px` borders, tight vertical density, and native tabular numerals (`font-variant-numeric: tabular-nums`) so live metrics never jitter.
- **Best For:** Project management tools, B2B SaaS workspaces, analytics dashboards, enterprise admin panels.

#### Output 2: Developer Platform & AI Infrastructure UI (The Vercel Standard)
- **Fonts:** `Geist` (Variable, 600–800 with `tracking-tight` for hero headlines; 400–500 for UI) + `Geist Mono` (logs, CLI commands, API snippets).
- **UI Characteristics:** Sharp letterforms tuned specifically for dark mode and high-contrast OLED environments; stark black/off-black surfaces, crisp hairline dividers, and unified technical typography across marketing and product.
- **Best For:** Developer tools, AI infrastructure, cloud deployment consoles, technical documentation.

#### Output 3: Collaborative & Consumer-Facing SaaS UI
- **Fonts:** `Plus Jakarta Sans` (ExtraBold/Bold headings, or primary friendly UI) + `Inter` (dense body paragraphs, settings, and tables).
- **UI Characteristics:** Geometric warmth with wider apertures and a tall x-height so headings feel energetic and approachable while body text stays effortless to scan.
- **Best For:** Collaborative workspaces, HR tech, modern fintech SaaS, customer portals.

#### Output 4: AI-Native Design-Engineering Landing Page
- **Fonts:** `Instrument Serif` (often italicized for expressive hero statements like *"The speed of thought"*) + `Inter` or `Geist` (UI controls, pricing cards, feature descriptions).
- **UI Characteristics:** Combines editorial literary prestige in the hero with razor-sharp SaaS precision in product UI previews and interactive bento cards.
- **Best For:** AI-native creative tools, design engineering platforms, boutique SaaS launches.

---

### 1.2 Mobile Apps (Fintech, Luxury, Healthcare, DTC)

#### Output 5: Fintech & Crypto Wallet Mobile UI
- **Fonts:** `Space Grotesk` (Headings & balance amounts like `$14,250.00` in Bold) + `DM Sans` (Body copy, transaction rows, navigation labels).
- **UI Characteristics:** Balances cutting-edge technical authority (`Space Grotesk`'s neo-grotesque quirks) with low-contrast, ultra-legible neutral numbers and microcopy (`DM Sans`) on compact mobile viewports.
- **Best For:** Mobile banking, crypto wallets, investment trackers, Neo-banks.

#### Output 6: Luxury & High-Fashion E-Commerce Mobile UI
- **Fonts:** `Syne` (Medium/Bold for high-impact category headers and splash screens) + `Outfit` (Body, product descriptions, minimalist CTAs).
- **UI Characteristics:** High whitespace ratios, wide editorial display footprint from `Syne`, grounded by `Outfit`'s softly rounded geometric precision on product detail pages (PDPs).
- **Best For:** Luxury fashion apps, editorial lookbooks, boutique skincare/homeware stores.

#### Output 7: Healthcare & Telehealth Mobile App UI
- **Fonts:** `Outfit` (Patient dashboard headers, appointment titles) + `DM Sans` (Clinical notes, medication schedules, vitals logs).
- **UI Characteristics:** Avoids sterile or cold hospital aesthetics; prioritizes empathy, generous touch targets (`>= 48px`), calm pastel/neutral surfaces, and high legibility across all age groups.
- **Best For:** Telehealth booking flows, patient portals, medication & wellness trackers.

#### Output 8: Trend-Forward DTC Streetwear & Lifestyle Storefront
- **Fonts:** `Space Grotesk` (Punchy, blocky hero and collection titles) + `Outfit` (Buttons, filter chips, cart drawers, product specs).
- **UI Characteristics:** Bold visual contrast, snappy card grids, expressive promotional banners balanced with clean checkout usability.
- **Best For:** Gen-Z/millennial direct-to-consumer shopping apps, sneaker/streetwear drops.

---

### 1.3 Documentation, Knowledge Bases & Editorial

#### Output 9: Developer Documentation & API Hub (Mintlify / ReadMe Style)
- **Fonts:** `Manrope` (Bold/SemiBold for H1–H3, sidebars, search triggers) + `Source Serif 4` (Regular 400 for long-form technical guides) + `JetBrains Mono` (code blocks).
- **UI Characteristics:** Separates fast-scanning navigation chrome (`Manrope`) from deep-reading explanatory prose (`Source Serif 4`) to lower eye fatigue during long technical sessions.
- **Best For:** API documentation, SDK guides, engineering playbooks.

#### Output 10: Internal Company Wiki & Knowledge Base (Notion-Inspired)
- **Fonts:** `Manrope` (Medium/Bold UI chrome & headings) + `Lora` (Regular 400 body text).
- **UI Characteristics:** Generous x-height and calligraphic warmth (`Lora`) turn internal docs into readable digital handbooks while `Manrope` keeps metadata, breadcrumbs, and tables crisp.
- **Best For:** Company handbooks, design system wikis, digital gardens, publishing platforms.

#### Output 11: Magazine-for-Developers Editorial Layout
- **Fonts:** `Lora` or `Source Serif 4` (Large SemiBold H1/H2 titles) + `Manrope` (Regular body text and sidebar navigation).
- **UI Characteristics:** Reverses the usual sans-heading/serif-body pattern to create instant editorial personality without sacrificing UI clarity in dense sidebars and body layouts.
- **Best For:** Engineering blogs, changelog publications, research journals.

---

### 1.4 Creative Agency, Web3 & Gaming UI

#### Output 12: High-End Web3 & Digital Studio Agency UI
- **Fonts:** `Clash Display` (Hero titles, oversized statements) + `Satoshi` (Minimalist neo-grotesk body text, smart-contract details, navigation).
- **UI Characteristics:** Sharp angles and exaggerated display proportions paired with ultra-clean, neutral UI copy and dark atmospheric gradients.
- **Best For:** Crypto VC funds, NFT/Web3 platforms, flagship creative agency sites.

#### Output 13: Neo-Brutalist & Indie Creative Portfolio UI
- **Fonts:** `Bricolage Grotesque` (Expressive headings with distinct ink traps) + `Sora` (Spacious geometric UI buttons and descriptions).
- **UI Characteristics:** Thick black borders, sharp or unrounded corners, hard unblurred drop shadows (`4px 4px 0px #000`), and saturated primary accents (acid green, hot pink, electric blue).
- **Best For:** Indie game studios, experimental agency portfolios, youth-focused creative drops.

#### Output 14: Sci-Fi / Gaming HUD & Metaverse Hub UI
- **Fonts:** `Chakra Petch` (Squared-off robotic display headers, HUD stats, tokenomics) + `Sora` or `Satoshi` (High-DPI OLED menu items and inventory labels).
- **UI Characteristics:** Arcade-meets-terminal geometry tuned for dark OLED displays, leaderboards, and dense inventory/stat panels.
- **Best For:** Gaming portals, esports dashboards, Web3 gaming hubs, sci-fi interfaces.

---

### 1.5 Accessible & Dyslexia-Friendly Analytics / EdTech

#### Output 15: Enterprise Travel & Analytics Dashboard
- **Fonts:** `Lexend` (SemiBold/Bold dashboard titles and section anchors) + `Work Sans` (Regular/Medium for data tables, charts, and metrics).
- **UI Characteristics:** `Lexend` reduces visual crowding and boosts reading speed; `Work Sans` keeps numeric columns and filter toolbars structured and calm.
- **Best For:** Travel analytics, BI reporting tools, operations dashboards.

#### Output 16: Student & Educator-Friendly EdTech Platform
- **Fonts:** `Lexend` (Bold headings) + `Nunito` (Regular/SemiBold body, charts, and quiz UI).
- **UI Characteristics:** Rounded terminals (`Nunito`) soften clinical enterprise layouts while `Lexend`'s wide spacing supports students and neurodivergent readers.
- **Best For:** Learning management systems (LMS), classroom analytics, student portals.

#### Output 17: Barrier-Free / Dyslexia & Low-Vision Interface
- **Fonts:** `Atkinson Hyperlegible` (Regular/Bold across all UI, or paired cautiously with `Poppins` headers while keeping all data/body in `Atkinson`).
- **UI Characteristics:** Designed by the Braille Institute to eliminate ambiguous glyphs (`I` vs `l` vs `1`, `b` vs `d`). Paired with off-white/soft-tint backgrounds, generous row padding, and WCAG AAA contrast (`>= 7:1`).
- **Best For:** Public-sector services, healthcare records, accessibility-first analytics, assistive apps.

---

### 1.6 Enterprise Design Systems

#### Output 18: Cross-Platform Adaptive App (Google Material Design 3)
- **Fonts:** `Roboto` (or custom brand display font) mapped into **15 semantic scale tiers**: `Display`, `Headline`, `Title`, `Body`, and `Label` (each in Large, Medium, Small).
- **UI Characteristics:** Token-driven (`font-family-display`, `type-style-body-large`), tight tracking on Display sizes, looser tracking/leading on small Labels, integrated with dynamic color theming.
- **Best For:** Android/cross-platform consumer apps, multi-theme web applications.

#### Output 19: Native Apple Ecosystem UI (Apple HIG)
- **Fonts:** `SF Pro` (iOS/macOS), `SF Compact` (watchOS), `New York` (editorial serif), `SF Mono`.
- **UI Characteristics:** Mandatory **Dynamic Type** scaling, semantic roles (`Large Title`, `Title 1–3`, `Headline`, `Body`, `Callout`, `Footnote`, `Caption 1–2`), 120–130% default leading, and weight-driven hierarchy (avoiding ultra-light weights on critical text).
- **Best For:** iOS, iPadOS, macOS, watchOS, and visionOS native applications.

#### Output 20: Enterprise Cloud & Data Console (IBM Carbon)
- **Fonts:** `IBM Plex Sans`, `IBM Plex Serif`, `IBM Plex Mono`.
- **UI Characteristics:** Bifurcated into **Productive** styles (space-efficient, tight vertical rhythm for forms/tables like `body-01` and `heading-compact-01`) and **Expressive** styles (abundant whitespace for editorial/marketing pages).
- **Best For:** Cloud consoles, enterprise developer tools, data-heavy B2B platforms.

#### Output 21: Cross-OS Productivity Interface (Microsoft Fluent 2)
- **Fonts:** `Segoe UI Variable` (with native fallbacks to SF Pro / Roboto on non-Windows platforms).
- **UI Characteristics:** Uses **Weight** (100–700) and **Optical Size (`opsz`)** variable font axes—opening letter counters at small sizes (8pt) and tightening display proportions at large headings.
- **Best For:** Cross-platform productivity suites, Windows/Web desktop-class web apps.

#### Output 22: Enterprise Project & Issue Tracker (Atlassian Design System)
- **Fonts:** `Atlassian Sans` (custom derivative of Inter Variable with serifed uppercase `I`, spurred `G`, flat-top `3`, square punctuation) + `Atlassian Mono` (derived from `JetBrains Mono`) for product UI; `Charlie Sans` reserved strictly for brand marketing.
- **UI Characteristics:** Minor-third modular scale (`1.2x` factor rounded to multiples of `4` on a `16px` base), `1.2x` heading line heights, and strict token discipline.
- **Best For:** Issue trackers, team collaboration suites, dense project boards.

*(Bonus Pattern — **Merchant Power-Tool UI (Shopify Polaris)** uses a native system font stack and explicitly decouples semantic HTML elements `h1`–`h6`/`p` from visual text tokens so headings and dense order tables maintain strict visual hierarchy without breaking DOM semantics.)*

---

## 2. Visual Layout & Architectural Styles

Modern interfaces rarely use a single visual style in isolation; the strongest products layer them intentionally:

1. **Minimalist / Swiss Grid Foundation:** Neutral canvas, strict alignment grid, generous whitespace, and a single deliberate CTA accent to minimize cognitive load.
2. **Bento Grids:** Compartmentalized, asymmetrical card layouts (one hero card + companion tiles) with consistent `16px` gaps—ideal for SaaS feature showcases, dashboards, and portfolios.
3. **Glassmorphism 2.0 / Liquid Glass:** Translucent floating navigation bars, command palettes, and modals using `backdrop-filter: blur(16px)`, subtle semi-transparent fills (e.g., `rgba(255, 255, 255, 0.07)`), and crisp `1px` inner borders.
4. **Neo-Brutalism:** Raw print-inspired contrast, thick borders, and unblurred hard shadows (`4px 4px 0px #000`) for bold creative brands.
5. **Expressive / Kinetic Editorial Type:** Oversized, tightly tracked headlines or variable-weight display fonts acting as the primary visual anchor before a user reads details.

---

## 3. Typography Engineering Rules & Metrics

| Parameter | Best Practice Standard | Why / Implementation Detail |
|---|---|---|
| **Base Body Size** | `16px` (`1rem`) minimum | Going below `16px` for primary body copy degrades mobile readability. |
| **Unique Sizes per Screen** | `4–6` distinct sizes | Prevents visual clutter; organize by semantic role (`Display`, `Headline`, `Title`, `Body`, `Label`). |
| **Modular Type Scale** | `1.200` (Minor Third), `1.250` (Major Third), or `1.333` (Perfect Fourth) | Mathematical progression creates natural rhythm; always use `rem`/`em`, never fixed `px` for font sizes. |
| **Fluid Scaling (`clamp()`)** | `clamp(min, preferred_vw, max)` | Smoothly adapts headings/body across foldables to ultra-wide monitors without jarring breakpoint jumps. |
| **Body Line Height** | `1.4` to `1.6` (typically `1.5`) | Gives cramped lowercase letterforms room to breathe (e.g., `16px` font -> `24px` line-height). |
| **Heading Line Height** | `1.1` to `1.25` | Larger text carries inherent macro-whitespace and needs tighter vertical leading. |
| **Letter Spacing (Tracking)** | Headings: `-0.02em` to `-0.03em`; All-caps/Labels: `+0.05em` to `+0.1em`; Body: `0` (default) | Negative tracking sharpens heavy display headings; positive tracking prevents crowded uppercase labels. |
| **Line Length (Measure)** | `45–75` characters (sweet spot `60–65ch`) | Too wide causes eye tracking loss on return; too narrow breaks reading momentum. |
| **Text Alignment** | Left-align LTR body copy | Avoid centering multi-line paragraphs; ragged left edges slow down scanning. |
| **Numeric Alignment** | `font-variant-numeric: tabular-nums` | Mandatory for dashboards, pricing, tables, and live counters so `1111` and `9999` share identical widths. |
| **Font Weights** | Stick to `400`, `500`, `600`, `700` | Avoid ultra-light (`100–200`) weights for critical UI text to preserve legibility and contrast. |
| **Variable Fonts** | Single variable font file per family | Cuts HTTP requests, enables custom optical/weight tuning (`550`), and prevents layout shift. |

### Fluid `clamp()` Example
```css
:root {
  --font-size-heading: clamp(1.75rem, 1.2rem + 2.25vw, 3.2rem);
  --font-size-body: clamp(0.95rem, 0.9rem + 0.25vw, 1.125rem);
}
```

---

## 4. Layout, Grid, Color & Dark Mode Standards

### 4.1 The 8pt Grid & Proximity Rule
- **Base Increment:** Size margins, padding, and components in multiples of `8px` (`8px`, `16px`, `24px`, `32px`, `40px+`), using a `4px` sub-grid only for micro-adjustments (icon-to-label gaps, compact tags).
- **Internal <= External Rule (Gestalt Proximity):** Padding *inside* a container/card should always be less than or equal to the margin/gap *outside* between sibling containers so groupings read instantaneously.
- **Scanning Patterns:** Structure text-heavy pages (docs, blogs) for the **F-Pattern** and marketing/landing pages for the **Z-Pattern** leading directly to the primary CTA.

### 4.2 Color Palette: 60-30-10 & Semantic Tokens
- **60% Dominant:** Neutral canvas (whites, off-whites, or deep charcoals).
- **30% Secondary:** Structural surfaces (cards, sidebars, navbars, table headers).
- **10% Accent:** Primary CTAs, active indicators, and critical focus points.
- **Semantic Tokens (Never Hardcode Hex in Components):** Map raw palette scales (`slate-900`, `blue-500`) to functional roles (`--bg-canvas`, `--surface-card`, `--text-main`, `--text-muted`, `--interactive-primary`, `--feedback-error`).

### 4.3 Dark Mode Physics
- **No Naive Inversion:** Avoid `#FFFFFF` text on `#000000` backgrounds for long-form reading—it causes optical halation/vibration. Use off-black bases (`#121212`) with muted light text (`#E0E0E0`).
- **Elevation via Lightness, Not Shadows:** Drop shadows disappear on dark surfaces. Communicate `z-index` hierarchy by stepping up surface lightness:
  - Base Canvas: `#121212` -> Card Surface: `#1E1E1E` -> Popover / Dropdown: `#2C2C2C`.
- **Desaturate Accents:** Slightly desaturate and lighten vibrant brand hues in dark mode so neon colors don't vibrate against dark surfaces.

---

## 5. Accessibility (WCAG 2.2) & Micro-Interactions

### 5.1 WCAG 2.2 Contrast & Input Rules
- **WCAG AA (Minimum Baseline):**
  - Normal text (`< 18pt / 24px`, or `< 14pt bold`): **`>= 4.5:1`** contrast ratio.
  - Large text (`>= 18pt / 24px`, or `>= 14pt bold`): **`>= 3:1`**.
  - Interactive UI boundaries, form inputs, and functional icons: **`>= 3:1`** against adjacent backgrounds.
- **WCAG AAA (Enhanced):** **`>= 7:1`** for normal text, **`>= 4.5:1`** for large text.
- **No Color-Only Status:** Always pair semantic colors (errors, links, success) with icons, underlines, or weight/label changes.
- **Touch Targets:** Minimum **`48x48px`** interactive target size on mobile/touch interfaces, with at least `8px` spacing between adjacent targets.
- **Zoom & Scaling:** Support up to `200%` browser/OS text scaling without horizontal clipping or overlapping containers; enforce logical keyboard tab order and descriptive ARIA labels.

### 5.2 Micro-Interactions
- **Timing:** Keep state feedback between **`150ms` and `400ms`** (`200ms–250ms` ideal). Slower animations feel sluggish.
- **Purposeful Continuity:** Every micro-interaction should communicate state (trigger -> rules -> feedback -> loop/mode) using subtle transitions rather than decorative distractions.

---

## 6. AI-Native & Data-Dense Dashboard Patterns

1. **Contextual AI Affordances (No Blank-Box Paralysis):** Embed prompt bars, command palettes, and inline quick-actions directly inside workspaces rather than isolating users in an empty chat window.
2. **Trust-by-Design Layers:** AI-generated outputs should surface inline source citations, confidence indicators, reasoning/progress logs (for agentic workflows), quick-edit toggles, and single-click undo paths.
3. **Calm, Resilient Data Tables:**
   - Sticky headers with subtle `backdrop-filter` blur when scrolling.
   - Narrative AI summary briefs above complex metric grids to highlight anomalies first.
   - Enforced `tabular-nums`, generous vertical cell padding, and contextual row micro-actions.

---

## 7. Implementation Blueprint: Next.js & Tailwind CSS v4

Using `next/font/google` with variable fonts and Tailwind CSS v4 (`@theme`) provides **build-time self-hosting**, **GDPR compliance** (no external runtime Google Fonts `<link>` requests), and **Zero Cumulative Layout Shift (CLS)** via automatic fallback metric overrides (`size-adjust`, `ascent-override`, `descent-override`).

### Step 1: Load Variable Fonts in `app/layout.tsx`
```tsx
import { Inter, Geist_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
```

### Step 2: Bind Tokens in Tailwind CSS v4 (`app/globals.css`)
```css
@import "tailwindcss";

@theme {
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif,
    "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  --font-mono: var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace;
}
```

### Step 3: Standardized Semantic Typography Classes (shadcn/ui Style)
- **Hero Heading:** `text-4xl md:text-5xl font-extrabold tracking-tight text-balance`
- **Section Heading:** `text-3xl font-semibold tracking-tight`
- **Body Copy:** `text-base leading-relaxed max-w-[65ch]`
- **Dashboard Metric / Table Cell:** `text-sm font-medium tabular-nums`
- **Muted / Metadata Label:** `text-xs font-medium uppercase tracking-wider text-muted-foreground`

---

## 8. Pre-Ship UI & Typography Checklist

- [ ] **Two-Tier Font Discipline:** Marketing/hero display font is distinct from or properly scaled above dense UI/table typography (max 2–3 font families total).
- [ ] **Variable Fonts + `next/font`:** Zero external `<link href="https://fonts.googleapis.com...">` tags; variable fonts loaded with `display: 'swap'` and `antialiased` body rendering.
- [ ] **Base Size & Scale:** Primary body text is `>= 16px` (`1rem`), using `rem` units and a consistent modular or semantic scale (`4–6` distinct sizes per view).
- [ ] **Leading, Tracking & Measure:** Body line-height `1.4–1.6`, heading line-height `1.1–1.25`, negative tracking on large headings, positive tracking on uppercase labels, and `45–75ch` paragraph measure.
- [ ] **Tabular Numbers:** All financial figures, analytics tables, and live counters enforce `font-variant-numeric: tabular-nums`.
- [ ] **8pt Grid & 60-30-10 Balance:** Spacing adheres to `4px`/`8px` increments (`padding <= margin` proximity rule), and color follows 60-30-10 semantic tokens.
- [ ] **Dark Mode Elevation:** Surfaces lighten with elevation (`#121212` -> `#1E1E1E` -> `#2C2C2C`) instead of pure black + drop shadows, with desaturated accents.
- [ ] **WCAG 2.2 Compliance:** Normal text `>= 4.5:1`, large text & UI controls `>= 3:1`, touch targets `>= 48x48px`, and status never communicated by color alone.
