export type ProjectStatus = "completed" | "in-progress" | "archived";

export type ProjectPlatform = "web" | "ios" | "android" | "cross-platform";

// Where a project came from. Omitted means a personal project.
export type ProjectKind = "personal" | "capstone" | "academic";

export type AppScreen = {
  label: string;
  src?: string; // portrait screenshot under /public/projects/ — placeholder shown until added
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  techStack: string[];
  status: ProjectStatus;
  year: number;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  coverImage?: string; // path under /public/projects/ — used as the demo video poster

  // School work
  kind?: ProjectKind;
  course?: string; // e.g. "BSIT, LSPU" — shown in the detail page Type row

  // Mobile projects
  platform?: ProjectPlatform; // defaults to "web"
  appStoreUrl?: string;
  playStoreUrl?: string;
  apk?: { url: string; version: string; size: string }; // sideloadable Android build, e.g. a GitHub Release asset
  demoVideo?: string; // 16:9 walkthrough under /public/projects/ — coverImage is used as the poster
  screens?: AppScreen[];
  highlights?: string[];
};

export const projects: Project[] = [
  {
    slug: "gising",
    title: "Gising — Destination Alarm for Commuters",
    summary:
      "An Android destination alarm for jeepney, bus and train commuters in the Philippines. Pick your stop, lock your phone, and it rings like a clock alarm when you're close, with an offline street map of Mega Manila built in.",
    // One line per paragraph: the detail page renders newlines as line breaks
    description: `Gising is Filipino for "Wake up!", what a seatmate says when you've dozed off and your stop is coming up. Doze off or ride an unfamiliar route and you miss your stop; Gising wakes you instead. You set your stop by searching ("Cubao", "Ayala MRT") or tapping the map, choose how early to be warned (300 m to 2 km), start the trip and put your phone away. Gising tracks the trip with the screen locked and rings at alarm volume, even on silent, waking the screen with a full-screen alarm that's easy to hit in a moving jeepney.

The hard part is deciding when to ring from rough city GPS. A pure geofence function takes each reading and ignores glitches (poor accuracy, stale or out-of-order readings, impossible speeds). It needs two readings in a row inside the radius before it rings, and it can tell when a fast train skipped past the stop between readings. Because a real phone puts its CPU to sleep with the screen off, Gising holds a wake lock during a trip, and a simple native stop check on the same GPS readings rings the alarm even if the WebView is asleep. I proved it on an emulator by freezing the WebView's process with the screen off. The design is a map and one card, greys plus a single amber accent, in light and dark mode. Settings checks notification, full-screen alarm and battery permissions and links straight to the right Android setting.

I built Gising solo, from planning to signed releases (it was called Para Po until version 1.4.0). It's a React and TypeScript app wrapped with Capacitor, with small native Java plugins: the alarm (alarm audio stream, crescendo, vibration and a lock-screen full-screen intent) and a reader for the offline map. The map is a Protomaps vector basemap drawn with MapLibre GL JS from one 38 MB PMTiles file stored uncompressed inside the APK. The plugin serves byte ranges to the map because Capacitor's local server can't. The website hosts a browser preview that plays a demo ride down EDSA.`,
    tags: ["Mobile", "Maps", "Transport"],
    techStack: [
      "React",
      "TypeScript",
      "Capacitor",
      "Android",
      "Java",
      "MapLibre GL JS",
      "Protomaps",
      "PMTiles",
      "Vite",
      "Tailwind CSS",
      "Vitest",
      "Playwright",
      "GitHub Actions",
      "Vercel",
    ],
    status: "in-progress",
    year: 2026,
    liveUrl: "https://gising.vercel.app",
    githubUrl: "https://github.com/Lorredo/gising",
    featured: true,
    platform: "android",
    apk: {
      url: "https://github.com/Lorredo/gising/releases/download/v1.4.1-android/gising-1.4.1.apk",
      version: "1.4.1",
      size: "45 MB",
    },
    screens: [
      { label: "Plan", src: "/projects/gising/plan.png" },
      { label: "Search", src: "/projects/gising/search.png" },
      { label: "Set Stop", src: "/projects/gising/set-stop.png" },
      { label: "On the Way", src: "/projects/gising/on-the-way.png" },
      { label: "Alarm", src: "/projects/gising/alarm.png" },
      { label: "Arrived", src: "/projects/gising/arrived.png" },
      { label: "Settings", src: "/projects/gising/settings.png" },
      { label: "Dark Mode", src: "/projects/gising/dark-mode.png" },
    ],
    highlights: [
      "Rings with the phone locked: a location foreground service keeps tracking, and the alarm plays on the alarm stream so it sounds even on silent",
      "Wakes the screen with a full-screen alarm over the lock screen: I'm getting off, or Snooze 1 min",
      "Glitch-proof geofence: a pure, 100%-test-covered function that filters bad GPS, needs two readings inside the radius, and warns when a fast train may have passed the stop",
      "Offline street map of Mega Manila built into the APK, read in place by a native plugin as a workaround for a Capacitor range-request bug",
      "Self-checking setup: flags notification, full-screen alarm and battery settings that would stop it ringing, with a button to each Android setting",
      "A demo ride down EDSA at up to 50× speed, so the whole flow, including the locked-screen alarm, can be tested from a desk or an emulator",
      "Tested end to end: ~395 unit tests, Playwright on phone sizes, zero axe accessibility violations in light and dark, and CI that builds the APK on every push",
      "Signed APK releases on GitHub that install over earlier versions and keep settings",
    ],
  },
  {
    slug: "fintrack",
    title: "FinTrack — Personal Finance for Philippine Pay Cycles",
    summary:
      "A cross-platform personal finance app built for Philippine pay cycles, with payday-based spending limits, bill tracking, on-device receipt scanning and offline-first sync.",
    // One line per paragraph: the detail page renders newlines as line breaks
    description: `FinTrack is a cross-platform personal finance app designed around the semi-monthly pay cycle common in the Philippines. Users track income, expenses and transfers across e-wallets and bank accounts such as GCash and Maya. Its core feature, Safe to Spend, calculates a daily spending limit until the next payday (the 15th or 30th, or the working day before when it falls on a weekend or Philippine holiday) from expected salary and allowances, net of upcoming bills, savings and spending to date, and never above the actual wallet balance. Each day's amount is set at the start of the day, and the app tracks what's been spent today against it, rolling any unspent money over to the remaining days.

Beyond day-to-day tracking, the app manages recurring bills with reminders, one-tap payday income recording (including pay that arrives early), a pay period history that compares each payday with its plan, personal loans (utang) and rotating savings groups (paluwagan), category budgets, and PDF/Excel reporting. Receipts from GCash, Maya or banking apps are read on-device with Google ML Kit to pre-fill transactions, and an offline-first design lets users keep recording without a connection, with changes synced automatically once they're back online.

I designed and built FinTrack end to end as a solo developer, covering UX, mobile, backend, database and deployment. It's a monorepo with a React Native (Expo) client and a Go REST API on serverless PostgreSQL (Neon), containerized with Docker and hosted on Render. The backend follows a layered architecture (routes → handlers → services → data access) with JWT authentication middleware, request validation, and integration tests against a real PostgreSQL database. The mobile app uses a feature-based architecture, a custom design system, and a TanStack Query data layer backed by an encrypted offline cache.`,
    tags: ["Mobile", "Full Stack", "Finance"],
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "NativeWind",
      "TanStack Query",
      "Zustand",
      "Go",
      "Fiber",
      "PostgreSQL",
      "Neon",
      "Docker",
      "Render",
      "ML Kit",
      "MMKV",
    ],
    status: "in-progress",
    year: 2026,
    githubUrl: "https://github.com/Lorredo/fintrack",
    featured: true,
    coverImage: "/projects/fintrack/cover.png",
    platform: "cross-platform",
    apk: {
      url: "https://github.com/Lorredo/fintrack/releases/download/v1.9.0/fintrack-1.9.0-release.apk",
      version: "1.9.0",
      size: "47 MB",
    },
    demoVideo: "/projects/fintrack/demo.mp4",
    screens: [
      { label: "Dashboard", src: "/projects/fintrack/dashboard.png" },
      { label: "Safe to Spend", src: "/projects/fintrack/safe-to-spend.png" },
      { label: "Bills", src: "/projects/fintrack/bills.png" },
      { label: "Utang", src: "/projects/fintrack/utang.png" },
      { label: "Paluwagan", src: "/projects/fintrack/paluwagan-details.png" },
      { label: "Budgets", src: "/projects/fintrack/budgets.png" },
      { label: "Transactions", src: "/projects/fintrack/transactions.png" },
      { label: "Reports", src: "/projects/fintrack/reports.png" },
      { label: "Receipt Scan", src: "/projects/fintrack/scan-receipt.png" },
      { label: "Offline", src: "/projects/fintrack/offline.png" },
      { label: "PIN Lock", src: "/projects/fintrack/pin-lock.png" },
    ],
    highlights: [
      "Payday-aware budgeting: a daily Safe to Spend limit until the next payday, which moves for weekends and Philippine holidays, planned from salary and allowances and capped at real wallet balances",
      "Daily spending tracker: today's amount fixed at the start of the day, with spent and left today shown as a progress bar; overspending lowers the days after, and unspent money rolls over",
      "Pay period history: each past payday compared with its plan (received, bills, savings and spending), worked out from existing transactions with each period's plan saved",
      "Offline-first sync: an encrypted outbox replays changes in order, and client-generated IDs make retries idempotent",
      "On-device receipt scanning: ML Kit turns GCash, Maya and bank screenshots into transactions",
      "Bills and obligations: recurring bills, payday income logging, and utang and paluwagan tracking with local reminders",
      "Ledger and reporting: multi-wallet transfers with fees, category budgets with atomic rebalancing, and PDF/Excel exports",
      "Security: Google sign-in, rotating JWT refresh tokens, PIN and biometric lock, and encrypted local storage",
      "Platform and data: an Android home-screen widget and 20 versioned PostgreSQL migrations with data backfills",
    ],
  },
  {
    slug: "portfolio",
    title: "Developer Portfolio — This Site",
    summary:
      "My personal site, built with Next.js: projects with phone-screen galleries and APK downloads, an MDX blog, and a moderated guestbook, contact form, page views and project likes backed by PostgreSQL.",
    // One line per paragraph: the detail page renders newlines as line breaks
    description: `This site is where I show my work and write about it. It's a Next.js App Router project in TypeScript, styled with Tailwind CSS and animated with Framer Motion, with light and dark themes and a ⌘K / Ctrl+K command palette for jumping to any page, project or post.

Projects and blog posts are content files, not database rows. Each project is a typed entry in one file that drives its card, detail page, social preview image and sitemap entry. Mobile apps get a phone-frame screenshot gallery with a swipeable, keyboard-friendly lightbox, a demo video, and a direct APK download. The blog is written in MDX with syntax-highlighted code (Shiki), a table of contents, reading time and share links.

The interactive parts run on Next.js route handlers with Prisma and PostgreSQL on Supabase: page and post view counts, project likes, a guestbook where entries only appear once approved, and a contact form and newsletter that send email through Resend. Every form is validated with Zod and rate-limited per IP, and the site still renders if the database is unavailable. GitHub Actions type-checks and lints every pull request and deploys previews of branches to Vercel. A scheduled job queries the database every few days so Supabase's free tier doesn't pause it.`,
    tags: ["Web", "Full Stack"],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "MDX",
      "Shiki",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Resend",
      "Zod",
      "GitHub Actions",
      "Vercel",
    ],
    status: "in-progress",
    year: 2026,
    liveUrl: "https://artemlorredo-portfolio.vercel.app",
    githubUrl: "https://github.com/Lorredo/portfolio",
    featured: false,
    highlights: [
      "Typed content model: one projects file drives cards, detail pages, per-project social preview images and the sitemap",
      "Mobile project showcase: phone-frame galleries with a swipe and keyboard lightbox, demo videos and APK download links",
      "MDX blog with Shiki syntax highlighting, a table of contents, reading time and generated social preview images",
      "Moderated guestbook: entries are saved as pending and only shown once approved",
      "Contact form and newsletter through Resend, with Zod validation and per-IP rate limiting on every endpoint",
      "Page views and project likes in PostgreSQL via Prisma, with the site degrading gracefully when the database is unavailable",
      "CI on every pull request, preview deployments for branches, and a scheduled keep-alive for the Supabase free tier",
      "⌘K command palette, light and dark themes, and a hidden Konami-code easter egg",
    ],
  },
];

// Helpers used across the app

export const featuredProjects = projects.filter((p) => p.featured);

export const allTags = Array.from(
  new Set(projects.flatMap((p) => p.tags))
).sort();

export const allTechStack = Array.from(
  new Set(projects.flatMap((p) => p.techStack))
).sort();

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}
export function getProjectsByTag(tag: string): Project[] {
  return projects.filter((p) => p.tags.includes(tag));
}