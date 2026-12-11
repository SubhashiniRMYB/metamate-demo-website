export type NavChapter = {
  number: string;
  label: string;
  subtitle: string;
  href: "/" | "/investigation" | "/solution" | "/build";
};

export const NAV_CHAPTERS: NavChapter[] = [
  {
    number: "01",
    label: "Home",
    subtitle: "Brainstorm & core thesis",
    href: "/",
  },
  {
    number: "02",
    label: "Investigation",
    subtitle: "Market teardown & friction",
    href: "/investigation",
  },
  {
    number: "03",
    label: "The Solution",
    subtitle: "MetaMate product vision",
    href: "/solution",
  },
  {
    number: "04",
    label: "The Build",
    subtitle: "Code, hurdles & roadmap",
    href: "/build",
  },
];

export type ThoughtStep = {
  step: string;
  phase: string;
  headline: string;
  takeaway: string;
  href: string;
  linkLabel: string;
};

export const THOUGHT_TIMELINE: ThoughtStep[] = [
  {
    step: "01",
    phase: "BRAINSTORM",
    headline: "Whiteboard the demo bottleneck",
    takeaway: "Buyers want instant clarity, yet live demos sit behind calendar queues.",
    href: "/#root-friction",
    linkLabel: "Root friction",
  },
  {
    step: "02",
    phase: "SCOUT",
    headline: "Map who hits the wall daily",
    takeaway: "Five buyer and pre-sales archetypes stuck in repetitive walkthrough loops.",
    href: "/investigation#business-need",
    linkLabel: "Target teams",
  },
  {
    step: "03",
    phase: "SCRAPE",
    headline: "Audit active AI demo platforms",
    takeaway: "Reviewed Karumi, Supersonik, Rep, Demu, and Naoma—zero guesswork.",
    href: "/investigation#market-solutions",
    linkLabel: "Market audit",
  },
  {
    step: "04",
    phase: "DISSECT",
    headline: "Reverse-engineer 6 demo mechanics",
    takeaway: "Traced every step from room entry and DOM clicks to human escalation.",
    href: "/investigation#workflow-comparison",
    linkLabel: "6-axis matrix",
  },
  {
    step: "05",
    phase: "PINPOINT",
    headline: "Spot the solo-bot blind spot",
    takeaway: "Automation nails repeatable tours; specialists nail judgment and nuance.",
    href: "/investigation#opportunity",
    linkLabel: "Core gap",
  },
  {
    step: "06",
    phase: "ARCHITECT",
    headline: "Design a Human + AI tag-team",
    takeaway: "Pair an autonomous browser tour guide with same-room human teammates.",
    href: "/solution",
    linkLabel: "The Solution",
  },
  {
    step: "07",
    phase: "SHIP",
    headline: "Turn notes into running modules",
    takeaway: "FastAPI, LiveKit, Playwright, and voice AI—honestly split by readiness.",
    href: "/build",
    linkLabel: "The Build",
  },
];

export type UserGroup = {
  id: string;
  audience: string;
  bottleneck: string;
  outcome: string;
};

export const BUSINESS_USER_GROUPS: UserGroup[] = [
  {
    id: "frequent-saas",
    audience: "High-velocity SaaS teams",
    bottleneck: "Inbound demo volume floods pre-sales calendars across time zones.",
    outcome: "Instant live tours without booking queues.",
  },
  {
    id: "complex-b2b",
    audience: "Multi-module B2B software",
    bottleneck: "Static screenshots fail to convey deep menus, states, and logic.",
    outcome: "Guided tours inside the actual running app.",
  },
  {
    id: "sales-teams",
    audience: "Sales reps repeating basics",
    bottleneck: "Skilled closers burn hours reciting the same 15-minute orientation.",
    outcome: "Reps step in only where deal context demands them.",
  },
  {
    id: "enterprise-tech",
    audience: "Enterprise technical buyers",
    bottleneck: "Security, API, and architecture deep-dives stall solo scripts.",
    outcome: "BA, Dev, or QA joins the active call directly.",
  },
  {
    id: "zero-wait-prospects",
    audience: "Impatient evaluators",
    bottleneck: "Interest cools while waiting days for a calendar invite.",
    outcome: "Click Connect Now and tour the product within a minute.",
  },
];

export const TRADITIONAL_JOURNEY_STEPS = [
  "Website Visit",
  "Demo Request",
  "Scheduling",
  "Waiting",
  "Sales Representative Joins",
  "Product Walkthrough",
  "Follow-up",
] as const;

export const FRICTION_POINTS = [
  {
    title: "Calendar bottleneck",
    note: "Exploration pauses until a human rep opens a slot.",
  },
  {
    title: "Momentum decay",
    note: "Curiosity fades across days of scheduling emails.",
  },
  {
    title: "Script fatigue",
    note: "Specialists repeat identical intro tours every week.",
  },
  {
    title: "Expertise ceiling",
    note: "Deep technical or pricing topics force a second call.",
  },
  {
    title: "Lost product signal",
    note: "Buyer confusion rarely reaches engineering in structured form.",
  },
] as const;

export type CompetitorProfile = {
  name: string;
  tag: string;
  offers: string;
  mechanics: string;
  takeaway: string;
};

export const COMPETITORS: CompetitorProfile[] = [
  {
    name: "Karumi",
    tag: "Cross-Channel AI Agent",
    offers: "Autonomous AI demo presenter operating via voice or chat across web and calls.",
    mechanics: "Maps product surfaces and joins Google Meet, Zoom, or Teams as a live copilot.",
    takeaway: "Validated live call presence; underscored why role-based human co-hosting matters.",
  },
  {
    name: "Supersonik",
    tag: "Enterprise Video Agent",
    offers: "Enterprise AI video agent operating live software with custom avatars and memory.",
    mechanics: "Runs multi-language live calls tied to enterprise sales and enablement pipelines.",
    takeaway: "Confirmed enterprise demand for live app driving over static click-tours.",
  },
  {
    name: "Rep",
    tag: "Inbound Browser Agent",
    offers: "Autonomous B2B website demo agent combining synthetic voice, UI control, and qualification.",
    mechanics: "Shares a cloud browser on demand, clicks based on buyer prompts, then books an AE.",
    takeaway: "Inspired same-call human collaboration instead of deferring handoffs to later calls.",
  },
  {
    name: "Demu",
    tag: "24/7 Call Automation",
    offers: "Automated AI sales presenter delivering round-the-clock live walkthroughs.",
    mechanics: "Connects inbound prospects into live-style Google Meet Q&A sessions anytime.",
    takeaway: "Confirmed buyers expect instant room links alongside scheduled team slots.",
  },
  {
    name: "Naoma",
    tag: "Avatar Website Presenter",
    offers: "Two-way video avatar demo agent focused on website conversion and qualification.",
    mechanics: "Runs directly on landing pages with branded avatars, chat, and lead routing.",
    takeaway: "Showed low-friction browser video wins; pushed us toward crisp screen clarity over avatars.",
  },
];

export type WorkflowDimension = {
  id: string;
  dimension: string;
  traditional: string;
  typicalAiOnly: string;
  metamateApproach: string;
};

export const WORKFLOW_DIMENSIONS: WorkflowDimension[] = [
  {
    id: "initiate",
    dimension: "Demo Initiation",
    traditional: "Fill lead form; wait days for email scheduling.",
    typicalAiOnly: "Launch solo bot widget from the landing page.",
    metamateApproach: "Connect Now (~60s) or Schedule Slot (up to 10 guests + .ics).",
  },
  {
    id: "join",
    dimension: "Call Entry",
    traditional: "Human host opens Zoom or Google Meet.",
    typicalAiOnly: "AI avatar or voice widget opens in browser.",
    metamateApproach: "Agent + guests enter one LiveKit room via signed JWT links.",
  },
  {
    id: "explore",
    dimension: "Product Understanding",
    traditional: "Rep relies on memory and slide decks.",
    typicalAiOnly: "Reads ingested docs or pre-recorded tour paths.",
    metamateApproach: "Builds a cached Product Brief from public pages or gated app screens.",
  },
  {
    id: "navigate",
    dimension: "UI Navigation",
    traditional: "Manual mouse clicks by the sales rep.",
    typicalAiOnly: "Cloud browser or overlay advances pre-mapped steps.",
    metamateApproach: "Live Playwright Chromium (1280x800) with #ff3b6b highlights & read-only locks.",
  },
  {
    id: "questions",
    dimension: "Live Q&A",
    traditional: "Rep answers or promises a follow-up email.",
    typicalAiOnly: "Voice LLM replies from knowledge base and clicks tabs.",
    metamateApproach: "Silero VAD + STT allows mid-sentence barge-in grounded in current DOM.",
  },
  {
    id: "human-handoff",
    dimension: "Human Intervention",
    traditional: "Human owns everything; specialists need another meeting.",
    typicalAiOnly: "Captures lead and books a separate AE call.",
    metamateApproach: "BA, Sales, Dev, or Tester teammates receive room invites automatically.",
  },
];

export const METAMATE_WORKFLOW_STEPS = [
  { step: "01", title: "Prospect requests demo", detail: "Picks Connect Now or a scheduled slot." },
  { step: "02", title: "Config resolves", detail: "Loads target URL, auth rules, and team roles." },
  { step: "03", title: "Brief prepared", detail: "Synthesizes cached product context." },
  { step: "04", title: "Room launched", detail: "LiveKit issues signed browser join links." },
  { step: "05", title: "MetaMate joins", detail: "Voice + browser agent enters the video call." },
  { step: "06", title: "Live UI tour", detail: "Streams 1280x800 Chromium with highlights." },
  { step: "07", title: "Spoken Q&A", detail: "Handles voice prompts and interruptions live." },
  { step: "08", title: "Escalation cue", detail: "Flags topics needing human judgment." },
  { step: "09", title: "Teammate enters", detail: "Specialist joins the same active room." },
  { step: "10", title: "Co-hosted close", detail: "Human + AI finish the demo together." },
] as const;

export type CapabilityStatus = "implemented" | "experimental" | "planned";

export type CoreCapability = {
  id: string;
  title: string;
  status: CapabilityStatus;
  summary: string;
  spec: string;
};

export const CORE_CAPABILITIES: CoreCapability[] = [
  {
    id: "livekit",
    title: "LiveKit Video Rooms",
    status: "implemented",
    summary: "Zero-install browser calls via personal signed JWT links.",
    spec: "24 kHz audio out · 16 kHz audio in · 1280x800 @ 10 FPS",
  },
  {
    id: "ai-demos",
    title: "Brief-Guided AI Tours",
    status: "implemented",
    summary: "Walks public sections or app screens in logical sequence.",
    spec: "briefs/*.md + live DOM context",
  },
  {
    id: "screen-share",
    title: "Visual Screen Focus",
    status: "implemented",
    summary: "Streams live Chromium and outlines active elements on screen.",
    spec: "4px #ff3b6b highlight · 8s duration",
  },
  {
    id: "browser-nav",
    title: "Live DOM Navigation",
    status: "implemented",
    summary: "Clicks, scrolls, and switches views via real browser tools.",
    spec: "open_page · click · scroll · show_text · go_back",
  },
  {
    id: "secure-access",
    title: "Read-Only Guardrails",
    status: "implemented",
    summary: "Supports demo logins while blocking destructive mutations.",
    spec: "Domain lock · blocks delete, save, submit, logout",
  },
  {
    id: "conversational",
    title: "Barge-In Voice Q&A",
    status: "implemented",
    summary: "Listeners interrupt mid-sentence and steer the walkthrough.",
    spec: "Silero VAD · Whisper/Vosk STT · Kokoro TTS",
  },
  {
    id: "human-invite",
    title: "Human Teammate Handoff",
    status: "experimental",
    summary: "Auto-invites BA, Sales, Dev, and QA with direct room links.",
    spec: "Booking invites live · live mid-call triggers experimental",
  },
  {
    id: "calendar",
    title: "Calendar & .ICS Sync",
    status: "implemented",
    summary: "Conflict checks, weekly admin grid, and automatic mail invites.",
    spec: "10s scheduler tick · external OAuth planned",
  },
  {
    id: "analytics",
    title: "Post-Demo Analytics",
    status: "planned",
    summary: "Structured buyer topics, objections, and product feedback.",
    spec: "Planned future capability",
  },
];

export const FEATURE_TO_ENGINEERING_MAP = [
  {
    feature: "Live video calls",
    engineering: "LiveKit WebRTC rooms & signed JWT tokens",
    module: "livekit_room.py",
    status: "implemented" as CapabilityStatus,
  },
  {
    feature: "AI participation",
    engineering: "Silero VAD, Whisper/Vosk STT, Kokoro TTS, LLM loop",
    module: "voice_agent.py",
    status: "implemented" as CapabilityStatus,
  },
  {
    feature: "Product navigation",
    engineering: "Playwright Chromium DOM mapper & safety filters",
    module: "browser.py",
    status: "implemented" as CapabilityStatus,
  },
  {
    feature: "Screen sharing",
    engineering: "CDP JPEG stream @ 10 FPS + #ff3b6b element highlights",
    module: "browser.py → livekit_room.py",
    status: "implemented" as CapabilityStatus,
  },
  {
    feature: "Human handoff",
    engineering: "Role-tagged team invites & shared room orchestration",
    module: "server/db.py · mailer.py",
    status: "experimental" as CapabilityStatus,
  },
  {
    feature: "Scheduling",
    engineering: "Slot conflict solver, 10s runner, & .ics invites",
    module: "server/demos.py",
    status: "implemented" as CapabilityStatus,
  },
  {
    feature: "Analytics",
    engineering: "Transcript mining & product feedback reporting",
    module: "Planned pipeline",
    status: "planned" as CapabilityStatus,
  },
];

export const ENGINEERING_CHALLENGES = [
  {
    hurdle: "Navigating unfamiliar DOMs on the fly",
    approach: "Caches a Product Brief first, then injects live clickable IDs (MARK_CLICKABLES_JS) at runtime.",
    tradeoff: "Reliable on semantic HTML; custom canvas UIs or heavy SPAs still need care.",
  },
  {
    hurdle: "Locking down authenticated demo sessions",
    approach: "Dedicated read-only demo logins paired with domain locks and mutation-blocking regexes.",
    tradeoff: "Credentials sit in prototype SQLite today; production needs encrypted secret vaulting.",
  },
  {
    hurdle: "Recovering when a browser click fails",
    approach: "Caps tool calls at 6 rounds per turn with go_back fallback and screen-text grounding.",
    tradeoff: "Keeps conversation flowing, though brittle SPA state transitions can still stall clicks.",
  },
  {
    hurdle: "Spotting when AI needs human backup",
    approach: "Separates factual UI tours from pricing, custom architecture, and compliance topics.",
    tradeoff: "Team invites fire on booking today; live mid-call escalation scoring is experimental.",
  },
  {
    hurdle: "Dropping a teammate into a live call",
    approach: "Every teammate receives a personal 48-hour LiveKit browser link to the exact active room.",
    tradeoff: "Joining takes one click; real-time Slack/SMS mid-call alerts remain on the roadmap.",
  },
  {
    hurdle: "Handling mid-sentence voice interruptions",
    approach: "Per-speaker Silero VAD plus >= 60% echo filtering triggers clean barge-in and 4s resume.",
    tradeoff: "Noisy rooms or overlapping voices can still introduce occasional false pauses.",
  },
  {
    hurdle: "Keeping session context across turns",
    approach: "Persists turn history, cached briefs, DOM snapshots, and meeting logs in the Admin Console.",
    tradeoff: "Strong in-session memory; cross-meeting analytics and CRM sync are planned.",
  },
];

export const BUILD_TIERS = {
  implemented: [
    "FastAPI portal & Basic-Auth Admin Console (server/app.py)",
    "6-table SQLite schema for products, people, and meetings (server/db.py)",
    "LiveKit 24 kHz voice & 1280x800 @ 10 FPS screen share (livekit_room.py)",
    "VAD + STT + TTS voice loop with barge-in (voice_agent.py)",
    "Playwright Chromium tours with #ff3b6b highlights (browser.py)",
    "Gemini → NVIDIA LLM brief & tool chain (llm_config.py · product_brief.py)",
    "10s demo scheduler & .ics SMTP invites (demos.py · mailer.py)",
  ],
  experimental: [
    "Multi-screen authenticated SPA exploration (up to 6 pages)",
    "Autonomous mid-call human escalation cues",
    "Recovery across dynamic non-standard frontend frameworks",
  ],
  planned: [
    "Zero-setup product exploration from a bare URL",
    "On-demand mid-call specialist pings (Slack / calendar)",
    "Post-demo conversation analytics & feedback clustering",
    "Encrypted credential vaulting & isolated session sandboxes",
  ],
} as const;

export const WHATS_NEXT_ITEMS = [
  {
    title: "Zero-setup URL exploration",
    detail: "Paste a product link and launch a safe, accurate tour automatically.",
  },
  {
    title: "Hardened browser autonomy",
    detail: "Verify DOM state changes reliably across complex single-page apps.",
  },
  {
    title: "Intelligent human handoff",
    detail: "Trigger live specialist alerts the moment uncertainty or deal nuance hits.",
  },
  {
    title: "Calendar-aware routing",
    detail: "Match available BA, Sales, or Dev teammates via external calendars.",
  },
  {
    title: "Demo conversation analytics",
    detail: "Turn call transcripts into clear objection and drop-off signals.",
  },
  {
    title: "Product feedback intelligence",
    detail: "Route recurring buyer confusion directly to product teams.",
  },
  {
    title: "Vaulted security & sessions",
    detail: "Upgrade demo auth to encrypted vaults and strict session isolation.",
  },
] as const;
