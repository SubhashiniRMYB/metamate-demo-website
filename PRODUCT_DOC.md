# Product Documentation — MetaMate (Live AI Product Demo Platform)

> **Source Analyzed:** `C:\Users\subhashini.r\Downloads\subha\subha`  
> **Target Workspace:** `C:\Users\subhashini.r\OneDrive - Tolaram Pte Ltd\Documents\pagepilot-clone\website` (Next.js 16.5.1 + React 19 + Tailwind CSS v4 + Bun starter)

---

## 1. Executive Summary & Product Overview

**MetaMate** is an AI-powered, voice-enabled live product demo agent and demo-scheduling platform. In the analyzed codebase, it is presented through a **Metayb** enterprise showcase website (`server/static/index.html`) alongside an administrative operations console (`server/static/admin.html`) and a Python/FastAPI + LiveKit + Playwright backend.

Instead of forcing prospects to wait days for a human sales engineer, visitors can either click **Connect now** to launch a live video call within ~60 seconds or **Schedule for later** to reserve a slot and invite colleagues. MetaMate joins the browser-based LiveKit video call as a participant, shares a live Chromium browser window (`1280×800`), walks visitors through the product section-by-section or screen-by-screen, listens to spoken questions in real time (supporting mid-sentence interruptions / barge-in), navigates the product UI live on screen, and explains features grounded strictly in an auto-generated **Product Brief** and current DOM state.

### Core Value Propositions
1. **Zero-Install Browser Video Demos:** Prospects join directly in their browser via `meet.livekit.io/custom` with a personal signed JWT join link.
2. **Real-Time Multimodal Show-and-Tell:** Combines low-latency speech-to-text, LLM tool calling, live Playwright DOM control with pink element highlighting (`#ff3b6b`), and neural text-to-speech.
3. **Public Websites & Authenticated Web Apps:** Works on public marketing sites (scraping pages via `httpx` + `BeautifulSoup`) and authenticated enterprise apps (logging in via Playwright, selecting key screens, and enforcing read-only safety guardrails).
4. **End-to-End Team Scheduling & Ops:** Built-in calendar conflict detection, SMTP/Gmail invite delivery with `.ics` calendar attachments, automatic role-based team notifications (`BA`, `SALES`, `DEV`, `TESTER`), and live process/log monitoring.

---

## 2. Target Personas & Use Cases

| Persona | Primary Surface | Goals & Key Actions |
| --- | --- | --- |
| **Prospect / Client (Guest)** | Public Landing Page (`/`) & LiveKit Call | Browse showcase products, trigger an instant demo or schedule a future slot for up to 10 guests, join via browser link, interrupt and ask questions out loud while watching MetaMate drive the product. |
| **Product Team Member** (`BA`, `SALES`, `DEV`, `TESTER`) | Email / `.ics` Invites & LiveKit Call | Automatically receive invitations with a personal join link whenever a demo is booked for an assigned product; join to observe or answer commercial/custom-quote/security questions. |
| **Admin / Demo Host** | Admin Console (`/admin`) | Manage team directory, register products & demo login credentials, trigger brief re-learning, monitor the weekly demo calendar, view real-time MetaMate logs, cancel/end live demos, and configure SMTP settings. |

---

## 3. System Architecture & Core Components

```mermaid
flowchart LR
    Visitor["Prospect Browser (/)"] -->|"REST API"| API["FastAPI Server (server/app.py)"]
    Admin["Admin Browser (/admin)"] -->|"HTTP Basic Auth"| API
    API -->|"Read/Write"| DB[("SQLite: data/metamate.db")]
    API -->|"Send HTML + .ics"| SMTP["SMTP Mailer (server/mailer.py)"]
    API -->|"Scheduler tick (10s) / Connect now"| Runner["Process Manager (server/demos.py)"]
    Runner -->|"Spawns subprocess"| Agent["Voice & Browser Agent (voice_agent.py)"]
    Agent -->|"Build/Load Brief"| Brief["Product Brief Generator (product_brief.py)"]
    Agent -->|"Drive & Screencast (CDP JPEG @ 10fps)"| Browser["Playwright Chromium (browser.py)"]
    Agent -->|"Chat Completions + Tool Calls"| LLM["LLM Chain (llm_config.py: Gemini -> NVIDIA)"]
    Agent <-->|"Audio In (16kHz) / Audio Out (24kHz) + Screen Track"| LK["LiveKit Room (livekit_room.py)"]
    Visitor <-->|"WebRTC (meet.livekit.io)"| LK
```

### 3.1 Codebase Module Inventory (Source Folder)

| File | Responsibility |
| --- | --- |
| `server/app.py` | FastAPI web app serving `/`, `/admin`, `/static/*`, public booking APIs, HTTP Basic–protected admin APIs, and the 10-second `asyncio` scheduler loop. |
| `server/db.py` | Thread-locked SQLite wrapper (`data/metamate.db`) defining 6 tables: `people`, `products`, `product_team`, `smtp_settings`, `meetings`, `meeting_attendees`. |
| `server/demos.py` | Booking validation, LiveKit JWT join-link generation, subprocess lifecycle for `voice_agent.py`, stdout log streaming to `logs/meeting-{id}.log`, and calendar state transitions. |
| `server/mailer.py` | SMTP/STARTTLS (`587`) & SMTP_SSL (`465`) email delivery with HTML/plain-text bodies and `METHOD:REQUEST` `.ics` calendar attachments for scheduled demos. |
| `voice_agent.py` | Core real-time agent: Silero VAD, faster-whisper / Vosk STT, echo & barge-in filtering, Kokoro TTS streaming, LLM conversation loop, and guided `Tour` state machine. |
| `browser.py` | Playwright Chromium controller (`1280×800`), CDP screencast streamer, text-based DOM mapper (`MARK_CLICKABLES_JS`, `READ_SCREEN_JS`, `PAGE_SECTIONS_JS`), element highlighter (`HIGHLIGHT_JS`), and safety filters. |
| `livekit_room.py` | Background `asyncio` LiveKit client publishing microphone audio (`24 kHz`) and screen share (`1280×800 @ 10 FPS`) while consuming per-participant `16 kHz` audio chunks. |
| `llm_config.py` | Unified OpenAI-compatible client with ordered provider/model fallback (`Gemini` -> `NVIDIA`), per-model rate-limit cooldowns, `20s` timeout, and Gemini `thought_signature` handling. |
| `product_brief.py` | Extracts text from public sites (`httpx` + `BeautifulSoup`, up to 8 pages) or logged-in app screens, synthesizes a structured brief via LLM, and caches it in `briefs/*.md`. |
| `server/static/*` | `index.html` (Metayb showcase + MetaMate launcher & booking modal), `admin.html` (4-tab admin SPA), `app.css` (admin design system), and `metayb/` branding assets (`logo.svg`, `favicon.png`, 9 industry PNGs). |

---

## 4. Detailed UI & UX Description

The product consists of **two distinct web UIs** with separate visual identities, plus the **live browser screen-share surface** viewed inside LiveKit Meet.

### 4.1 Surface 1: Public Showcase & Demo Booking Portal (`/`)

Implemented in `server/static/index.html` as a self-contained single-page application for **Metayb** featuring **MetaMate** as the embedded live demo assistant.

#### Visual Design Language & Tokens
- **Typography:**
  - Body & UI: `Geist` (`300–800`), fallback `system-ui, -apple-system, "Segoe UI", sans-serif`.
  - Display Headings & Metrics: `Space Grotesk` (`400–600`).
- **Color Palette:**
  - **Dark Sections:** Pure black (`#000`), deep navy (`#040816`), ink (`#04060c`), translucent dark borders (`rgba(255,255,255,.07)`), primary white text (`rgba(255,255,255,.92)`), secondary muted text (`rgba(255,255,255,.55)`).
  - **Light Sections & Modals:** White (`#fff`), soft gray tint (`#F7F8FA`), soft indigo-blue tint (`#EEF2FF`), slate text (`rgba(15,23,42,.9)` / `.56` / `.38`).
  - **Brand Accents:** Electric blue (`#0065FD`, `#2d6cff`, `#4D94FF`, `#0052CC`), cyan highlight (`#56c8ff`), primary button gradient (`linear-gradient(135deg, #3a78ff, #1d4fd0)`).
  - **Status Semantics:** Live green (`#22c55e` with pulsing `@keyframes ping` halo), success emerald (`#059669` on `#ecfdf5`), error crimson (`#dc2626` on `#fef2f2`), warning amber (`#b45309`).
- **Motion & Depth:** Cubic-bezier easing (`cubic-bezier(.19,1,.22,1)`), pill buttons (`border-radius: 100px`), floating hero tiles (`7s` ease-in-out), reduced-motion media query support (`prefers-reduced-motion: reduce`).

#### Page Layout & Sections (Top to Bottom)
1. **Fixed Top Navigation Bar (`header.nav`):**
   - `80px` height, `max-width: 1320px`. Starts transparent over the dark hero; on scroll (`scrollY > 40`), transitions to dark frosted glass (`rgba(4,8,22,.78)` with `backdrop-filter: blur(14px)`).
   - **Left:** Metayb SVG wordmark (`/static/metayb/logo.svg`, `34px` height).
   - **Center:** 5 anchor links — `Solutions`, `Products`, `Industries`, `About Us`, `Resources`.
   - **Right:** Dark pill CTA button `Book a live demo` (`[data-open-launcher]`).
2. **Full-Viewport Hero (`#top`, `min-height: 100vh`):**
   - **Background Composition:** Pure black backdrop with a centered `900×900px` radial blue glow, a vertical translucent architectural glass pillar (`150×540px`) bisected by a vertical glowing hairline, and 6 floating dark-glass rectangular tiles at staggered positions.
   - **Foreground Content (`max-width: 860px`):**
     - Pill eyebrow with pulsing green dot: `Live AI-guided product demos · Available now`.
     - Two-line `<h1>`: `"Transforming Business Through"` (`#f5f7fc`) above a gradient rotating headline (`48px–80px`) cycling every `3.2s` through: `Supply Chain`, `Finance`, `Artificial Intelligence`, `Automation`, `Data & Analytics`.
     - Subtitle explaining Metayb's AI transformation services and introducing MetaMate.
     - Dual CTAs: Primary gradient pill `Start a live demo →` (opens the MetaMate launcher panel) and ghost pill `Explore products` (`#products`).
     - Bottom centered `SCROLL` micro-label with a `34px` vertical gradient line.
3. **Solutions Section (`#solutions`):**
   - Light background, centered header with pill badge `Our solutions`, heading `Twelve capabilities. Infinite impact.` (`Infinite impact.` highlighted in `#4D94FF`), and 12 interactive pill chips (`Technology`, `AI`, `Data & Analytics`, `Automation`, `Finance`, `ERP`, `Cloud`, `Cybersecurity`, `BPM`, `IoT`, `Supply Chain`, `Ecommerce`) that tint blue on hover.
4. **Products & Platforms Section (`#products`):**
   - Dark section (`#040816`) with top radial blue glow and `3`-column card grid (`.prod-grid`).
   - Showcases 3 enterprise products in glass-gradient cards (`border-radius: 20px`, `padding: 30px`):
     - `01 · MARKETING PLATFORM` — **Brand Runner**
     - `02 · FINANCE AUTOMATION` — **Vendor Desk**
     - `03 · COMMUNICATION PLATFORM` — **Infinity Connect**
   - Each card ends with a `Watch a live demo →` button (with a pulsing green dot) that matches the product name against `/api/products` and opens its booking modal directly (or falls back to opening the launcher panel if not yet configured in DB).
5. **Industries Section (`#industries`):**
   - Light vertical gradient (`#fff` -> `#F7F8FA`), `3×3` card grid (`max-width: 960px`) with `44×44px` PNG icons from `/static/metayb/` for: `Manufacturing`, `Automotive`, `Logistics`, `Retail`, `Consumer Goods`, `Distribution`, `Pharmaceuticals`, `Finance`, `Agriculture`.
6. **Impact Metrics Section (`#impact`):**
   - Dark section featuring a `1px`-grid-divided 4-column stat bar (`border-radius: 20px`): `500+ STRONG TEAM`, `20+ BRANDS SERVED`, `$2B PORTFOLIO`, `12+ COUNTRIES`.
7. **Bottom CTA Band & Footer (`#contact`):**
   - Rounded (`28px`) dark-blue gradient callout card: `MetaMate · AI demo guide` eyebrow, `"See it live, in minutes. No sales call needed."`, and `Start a live demo →` button.
   - Pure black 4-column footer (`1.6fr 1fr 1fr 1fr`): Metayb logo + summary, `Solutions`, `Products`, `Company` (external link to `metayb.ai`, `#impact`, and `Live demo` button), plus copyright bar (`Live demos powered by MetaMate`).

#### Interactive Widget 1: Floating Launcher & Slide-Up Product Panel
- **Launcher Pill (`.launcher`):** Fixed bottom-right (`28px` from bottom/right, `z-index: 60`). Blue gradient pill containing a circular translucent video-camera icon badge with a pulsing green live dot on its top-right corner, primary label `Live demo`, and sublabel `AI guide online`. Clicking hides the launcher (`scale(.92)`, `opacity: 0`) and opens the panel.
- **Product Picker Panel (`.panel`):** Fixed bottom-right (`400px` wide, `max-height: min(640px, calc(100vh - 56px))`, `border-radius: 22px`).
  - **Header (`.panel-head`):** Dark-blue radial/linear gradient with `M` circular avatar + pulsing green status dot, title `MetaMate`, subtitle `AI demo guide · Online now`, `×` close button, and conversational intro prompt (`"Hi 👋 Which product would you like to see?..."`).
  - **Body (`.panel-body`):** Light `#F7F8FA` scrollable list under `CHOOSE A PRODUCT`. Displays 3 animated shimmer `.skeleton` placeholders while fetching `GET /api/products`, then renders clickable `.pcard` rows (monogram tile, product name, 1-line truncated description/URL, and `→` hover-animated arrow), or an empty/error state banner.
  - **Footer (`.panel-foot`):** `"Free, about 30 minutes · Runs in your browser, no install"`.

#### Interactive Widget 2: Multi-Step Booking Modal (`#demoModal`)
- Backdrop (`rgba(4,8,22,.62)` + `blur(6px)`), centered card (`max-width: 560px`, `border-radius: 22px`).
- **Persistent Modal Header:** `48×48px` blue gradient monogram square, `LIVE DEMO` eyebrow, product title, 2-line clamped description, and `×` close button (also closes on backdrop click or `Escape`).
- **Step 1 — Mode Selection (`#stepChoose`):**
  - 2-column choice cards (`.choices`):
    1. **Connect now:** Gradient lightning icon, `"Start a live demo right away. We'll email you the join link."`, green live tag `"Ready in about a minute"`.
    2. **Schedule for later:** Soft-blue calendar icon, `"Pick a time and invite your colleagues by email."`.
  - Info box (`.how`): Explains that MetaMate joins a video call, shares its screen, tours the product, accepts spoken questions anytime, and invites the product team.
- **Step 2a — Connect Now (`#stepNow`):**
  - Inputs: `Your name` (`placeholder="Jane Doe"`), `Work email` (`type="email"`, `placeholder="jane@company.com"`).
  - Inline error box (`#nowErr`) + footer row: `Back` button and `Start the demo` primary button (transitions to spinner + `Starting` during `POST /api/demos/now`).
- **Step 2b — Schedule for Later (`#stepLater`):**
  - Inputs: `Your name`, `Emails to invite` (`<textarea>`, supports comma/semicolon/newline separation, up to 10 emails, first email = booker), `Day` (`<input type="date">`, `min` = today).
  - **Time Slot Picker:** Label displays visitor's detected IANA timezone (`Intl.DateTimeFormat().resolvedOptions().timeZone`). Grid (`.slots`, `minmax(86px, 1fr)`) populates slots between `work_start_hour` and `work_end_hour` at `slot_minutes` steps, cross-referencing `GET /api/busy`.
    - **Slot States:** `Available` (white with blue border/text), `Booked` (gray `#f3f4f6`, strikethrough, disabled if in the past or overlapping `>= capacity`), `Picked` (blue gradient fill).
  - **Legend:** Color swatches for `Available` and `Booked`.
  - Footer row: `Back` button and `Schedule & send invites` button (disabled until a slot is picked).
- **Step 3 — Confirmation & Live Readiness (`#stepDone`):**
  - **If Connect Now:**
    - Live polling status banner (`#readyBox`) querying `GET /api/demos/{meeting_id}/status` every `3s` (up to 90 attempts):
      - `starting`: green-tinted box with spinner `"MetaMate is getting ready (about a minute)..."`.
      - `live`: pulsing green dot `"MetaMate is in the call. Join now!"`.
      - `failed` / `completed` / `cancelled`: red error banner advising retry or scheduling.
    - Email delivery summary (confirms emails sent to visitor + product team, or amber warning if SMTP failed while still allowing direct join).
    - Primary button `Join the call →` opening the signed LiveKit Meet URL in a new tab (`target="_blank"`).
    - 3-item checkmark checklist (`Allow your microphone when the browser asks`, `Headphones work best`, `MetaMate greets you a few seconds after you join`).
  - **If Scheduled:**
    - Large circular emerald checkmark icon, `"Your demo is booked"`, product name + localized date/time, invite count summary (`"Invites with the join link went to N people, including the product team"` or partial-send warning), and 2 reminder tips.

#### Public Responsive Behavior
- **`<= 980px` (Tablet):** Hides header nav links; switches `.prod-grid`, `.ind-grid`, `.impact`, and `footer .cols` to 2 columns; stacks `.cta-band` vertically.
- **`<= 620px` (Mobile):** Single-column `.prod-grid`, `.ind-grid`, and `.choices`; hides hero glass pillar, header CTA button, and launcher sublabel; expands `.panel` to full width (`left: 12px; right: 12px; bottom: 12px`).

---

### 4.2 Surface 2: Admin Console (`/admin`)

Implemented in `server/static/admin.html` + `server/static/app.css`, protected via HTTP Basic Auth (`ADMIN_USER` / `ADMIN_PASSWORD`).

#### Visual Design Language & Tokens (`app.css`)
- **Palette:** Light neutral canvas (`#f6f7fb`), pure white cards (`#fff`), `1px` borders (`#e5e7eb`), Indigo primary (`#4f46e5` / hover `#4338ca` / soft `#eef2ff`), emerald live/free (`#059669` / `#ecfdf5`), red busy/danger (`#dc2626` / `#fef2f2`), `12px` card radius, subtle elevation shadows.
- **Chrome:** Top bar (`.topbar`) with purple-indigo `M` gradient icon + `MetaMate admin` title on the left and `Open the public demo page →` link on the right. Below sits a `1180px` centered container with a 4-tab underline navigation bar (`Products`, `People`, `Calendar`, `Email (SMTP)`) and a fixed bottom-right dark toast notification (`.toast`).

#### Tab 1: Products (`#products`)
- **List View:** Header with `+ Add product` button; table showing `Product` (bold name, clickable external URL, 140-char description preview), `Team` (formatted per role: `BA:`, `Sales:`, `Dev:`, `Tester:`), `Login` (`Login` indigo chip + username, or muted `public`), and row actions: `Edit`, `Re-learn` (invalidates `briefs/product-{id}.md` via `POST /api/admin/products/{id}/relearn`), and `Delete`.
- **Add/Edit Product Modal (`#productModal`, `820px` wide):**
  - 2-column row: `Name` + `Product URL` (validated to start with `http://` or `https://`).
  - `Description` textarea (injected directly into MetaMate's prompt alongside the generated brief).
  - `Product team` 2×2 role grid (`BA`, `Sales`, `Dev`, `Tester`), each box containing a scrollable `140px`-tall checklist of people from the People directory.
  - Checkbox `The product has a login page` toggling an indented `.login-fields` section (`Login page URL`, `Username / email`, `Password` with `"Saved. Leave empty to keep it."` edit hint, and a read-only demo account reminder).

#### Tab 2: People (`#people`)
- **List View:** Header with `+ Add person` button; table showing `Name` (with optional job title subtext), `Email`, `Products` (gray chips formatted as `<Product> · <Role>`), and `Edit` / `Delete` actions (confirming cascade removal from product teams).
- **Add/Edit Person Modal (`#personModal`, `560px` wide):** `Name`, `Email` (uniqueness enforced), and optional `Job title`.

#### Tab 3: Calendar (`#calendar`)
- **Toolbar:** `Everyone` / specific person filter `<select>`, week pagination buttons (`←`, `This week`, `→`), and formatted week range title (`Mon – Sun`).
- **Weekly Time-Slot Grid (`.cal`):** Horizontal-scrollable 8-column CSS Grid (`70px` time label + 7 day columns; today's column header highlighted in indigo `#4f46e5`). Dynamically spans `WORK_START_HOUR` to `WORK_END_HOUR` and stretches automatically if any active/past demo occurred outside working hours (e.g., an off-hours `Connect now`).
  - Cell states: `Free` (green `#ecfdf5`), past time (muted `#fafafa`), occupied blocks showing truncated product name (+`N` if overlapping) colored by status: red `#fef2f2` (`scheduled`), emerald `#d1fae5` (`live`/`starting`), gray `#f3f4f6` (`completed`/`failed`). Clicking any occupied block opens the Meeting Details modal.
- **Demos This Week Table:** Lists `When`, `Product`, `Booked by` (with `Connect now` / `Scheduled` sublabel), status badge (`.status`), and `Details` button.
- **Auto-Refresh:** Polls `GET /api/admin/meetings` every `20s` while the Calendar tab is active and the Meeting Details modal is closed.
- **Meeting Details Modal (`#meetingModal`, `820px` wide):**
  - Header & summary: Status pill, formatted time range, LiveKit `room_name`, and latest `note` (e.g., `"MetaMate is in the call"` or exit code).
  - Attendees table: `Attendee` (name + email), `Type` (`Guest` gray chip or role indigo chip), and `Invite email` delivery status (`sent` in green, errors in red).
  - Action bar: `Resend invites` (for active/scheduled demos), `Show MetaMate log` (renders the last 200 non-`libwebrtc` lines from `logs/meeting-{id}.log` inside a dark `#0f172a` terminal `<pre class="log">`), `End demo now` (terminates active subprocess), and `Cancel demo` (for `scheduled` demos, freeing the slot).

#### Tab 4: Email (SMTP) (`#email`)
- `640px` configuration card with Gmail App Password setup guidance and inputs: `SMTP host` (default `smtp.gmail.com`), `Port` (default `587`), `Username (Gmail address)`, `Password (App Password)` (masked, preserves saved password when left blank), `Sender name` (default `MetaMate`), `Use STARTTLS (port 587)` checkbox, `Save` button, and an inline `send a test to...` input + `Send test` button.

---

### 4.3 Surface 3: Live Call & AI Browser Screen Share (`livekit_room.py` + `browser.py`)

When a demo runs, the prospect and product team see **LiveKit Meet** (`meet.livekit.io/custom`), where MetaMate appears as participant `"MetaMate"` with:
- **Screen Share Track (`1280×800 @ 10 FPS`):** Streams the live Chromium viewport. Whenever MetaMate clicks an element, scrolls to a section, or calls `show_text`, a **4px solid pink outline (`#ff3b6b`) with 4px offset** highlights the target element for 8 seconds so attendees visually follow what MetaMate is explaining.
- **Voice Track (`24 kHz` Kokoro TTS):** Speaks concise 1–3 sentence plain-speech explanations without markdown or `[id]` artifacts.

---

## 5. Functional Behavior & Lifecycle Flows

### 5.1 Demo Booking & Execution Lifecycle
1. **Connect Now (`POST /api/demos/now`):**
   - Validates product existence, email format, and slot availability (`busy_intervals < MAX_PARALLEL_DEMOS`).
   - Inserts `meetings` row (`kind="now"`, `status="starting"`) and `meeting_attendees` rows (guest + deduplicated product team members, each receiving a unique 48h LiveKit JWT `join_link`).
   - Immediately spawns `voice_agent.py` via `subprocess.Popen` and sends invite emails.
   - As `voice_agent.py` prints `Meeting started: room ...`, `_follow()` transitions meeting status to `live`.
2. **Schedule for Later (`POST /api/demos/schedule`):**
   - Validates up to `10` guest emails and checks slot availability for `[start, start + DEMO_MINUTES)`.
   - Inserts `meetings` row (`kind="scheduled"`, `status="scheduled"`) and emails everyone (guests + product team) with an attached `invite.ics` calendar request.
   - Scheduler (`demos.tick()`, every `10s`) launches `voice_agent.py` when `start_at <= now + 60s` (or marks `missed` if `start_at < now - 20m`).
3. **Completion & Cleanup:**
   - Agent waits up to `WAIT_FOR_GUEST_MINUTES` (default `15`) for all expected guests (`WAIT_FOR_PEOPLE`).
   - During the call, if all remote participants leave for `EMPTY_ROOM_SECONDS` (`90s`) or runtime exceeds `DEMO_MAX_MINUTES` (`DEMO_MINUTES + 15`), MetaMate ends the meeting cleanly (`status="completed"`).

### 5.2 Guided Tour & Voice Interaction Loop (`voice_agent.py`)
1. **Startup & Login:** Opens `DEMO_URL` (or `LOGIN_URL` first if `login_required`), fills credentials if provided, uses LLM (`pick_tour_pages`, up to `TOUR_MAX_PAGES=6`) to select key app screens (or `TOUR_PAGES` override), and builds/loads `briefs/<cache>.md`.
2. **Go-Ahead Gate:** In `call` mode, asks `"Hi everyone, welcome! I'm all set to show you <Product>. Shall we start?"`, handles `"not yet"`/`"wait"` or preliminary questions, and begins once someone says yes (`YES_WORDS`).
3. **Guided Tour (`Tour`):**
   - *Public website:* Splits start page into `<=10` heading-based sections (`PAGE_SECTIONS_JS`) and scrolls/highlights each in order.
   - *Logged-in app:* Visits each selected screen and explains what is shown and typical workflows.
   - Pauses `TOUR_GAP` (`1.5s`) between stops; resumes `RESUME_AFTER_ANSWER` (`4s`) after answering an interruption unless the user explicitly says `"hold on"` / `"pause"` (`STOP_WORDS`), in which case it waits for `"continue"` (`CONTINUE_WORDS`).
4. **Live Q&A & Barge-In:**
   - Per-participant `Listener` runs Silero VAD (`512`-sample frames).
   - If someone speaks >= `BARGE_IN_SEC` (`0.5s`) and >= `BARGE_IN_WORDS` (`3` non-echo words) while MetaMate is talking, `Speaker.interrupt()` stops TTS playback and LLM streaming immediately.
   - Echo cancellation (`is_echo()`) drops filler-only utterances or >= `60%` word overlap with MetaMate's recent 30s speech.
   - LLM answers using `BROWSER_TOOLS` (`open_page`, `click`, `scroll`, `show_text`, `go_back`) up to `MAX_TOOL_ROUNDS=6`, with a nudge check if the LLM promises an action without calling a tool.
5. **Read-Only Safety Guardrails (`browser.py`):**
   - Domain lock (`_allowed()`) blocks navigating off-site or hitting `logout`/`signout` URLs.
   - `DANGEROUS` regex refuses clicks on destructive/mutating controls (`delete`, `remove`, `save`, `publish`, `submit`, `send`, `reset`, `archive`, `update`, etc.), instructing the LLM to explain what the button would do instead.

---

## 6. Data Model & API Reference

### 6.1 SQLite Schema (`server/db.py`)
- **`people`:** `id`, `name`, `email` (UNIQUE), `title`, `created_at`
- **`products`:** `id`, `name`, `url`, `description`, `login_required`, `login_url`, `login_username`, `login_password`, `created_at`
- **`product_team`:** `product_id` (FK), `person_id` (FK), `role` (`BA | SALES | DEV | TESTER`), PK `(product_id, person_id, role)`
- **`smtp_settings`:** singleton `id=1`, `host`, `port`, `username`, `password`, `from_name`, `use_tls`
- **`meetings`:** `id`, `product_id` (FK), `product_name`, `kind` (`now | scheduled`), `status` (`scheduled | starting | live | completed | failed | cancelled | missed`), `room_name`, `start_at`, `end_at`, `booked_by`, `note`, `created_at`
- **`meeting_attendees`:** `meeting_id` (FK), `email`, `name`, `kind` (`guest | team`), `role`, `person_id`, `join_link`, `email_status`

### 6.2 HTTP Endpoints (`server/app.py`)
- **Pages:** `GET /`, `GET /admin` (Basic Auth)
- **Public API:**
  - `GET /api/config` -> `{ demo_minutes, slot_minutes, work_start_hour, work_end_hour, capacity }`
  - `GET /api/products` -> `[{ id, name, url, description }]`
  - `GET /api/busy?start=&end=` -> `[{ start_at, end_at }]`
  - `POST /api/demos/now` -> `{ meeting_id, room, start_at, end_at, join_link, emails }`
  - `POST /api/demos/schedule` -> `{ meeting_id, room, start_at, end_at, emails }` (`join_link` omitted; sent via email)
  - `GET /api/demos/{meeting_id}/status` -> `{ status }`
- **Admin API (HTTP Basic Auth):**
  - People: `GET /api/admin/people`, `POST /api/admin/people`, `PUT /api/admin/people/{id}`, `DELETE /api/admin/people/{id}`
  - Products: `GET /api/admin/products`, `POST /api/admin/products`, `PUT /api/admin/products/{id}`, `DELETE /api/admin/products/{id}`, `POST /api/admin/products/{id}/relearn`
  - SMTP: `GET /api/admin/smtp`, `PUT /api/admin/smtp`, `POST /api/admin/smtp/test`
  - Calendar/Meetings: `GET /api/admin/meetings?start=&end=&person_id=`, `POST /api/admin/meetings/{id}/cancel`, `POST /api/admin/meetings/{id}/end`, `GET /api/admin/meetings/{id}/log`, `POST /api/admin/meetings/{id}/resend`

---

## 7. Current Workspace Alignment (`pagepilot-clone/website`)

Currently, the workspace at `C:\Users\subhashini.r\OneDrive - Tolaram Pte Ltd\Documents\pagepilot-clone\website` is an uncustomized **Next.js 16.5.1 + React 19.3.1 + Tailwind CSS v4 + Bun** single-page starter containing only placeholder sections in `src/app/page.tsx`, `src/app/layout.tsx`, and `src/app/globals.css`.

To recreate or host the analyzed product's frontend in this Next.js workspace:
1. **Public Showcase & Booking UI (`/`)**: Port the Metayb landing page sections, rotating hero typography, floating **MetaMate** launcher pill, slide-up product picker panel, and 3-step booking modal (`Connect now`, `Schedule for later` slot grid, live readiness polling) into `src/app/page.tsx` and modular client components, copying `/static/metayb/*` assets into `public/metayb/`.
2. **Admin Console (`/admin`)**: Implement `src/app/admin/page.tsx` with the 4-tab layout (`Products`, `People`, `Calendar`, `Email (SMTP)`), weekly availability grid, and meeting details/log viewer modal.
3. **API Integration**: Either configure Next.js rewrites/proxy routes in `next.config.ts` / `src/app/api/*` forwarding `/api/*` to the Python FastAPI server (`server/app.py` on port `8000`) so Playwright, LiveKit, Silero VAD, Whisper, and Kokoro continue running in Python, or re-implement the CRUD/calendar persistence layer in Next.js Route Handlers backed by SQLite while delegating agent execution to the Python worker.
