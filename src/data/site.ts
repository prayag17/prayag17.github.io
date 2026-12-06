// Everything the site says lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Prayag",
  role: "CS student & open-source builder",
  github: "https://github.com/prayag17",
  githubHandle: "prayag17",
  // Put your photo at public/photo.jpg (an upper-body shot, roughly 4:5) and
  // set this to "/photo.jpg". Until then the hero shows a dithered placeholder.
  photo: null as string | null,
  // Fill these in to show them in the contact section. Leave empty to hide.
  email: "",
  linkedin: "",
  x: "",
}

export type Shot = { src: string; alt: string }

export type Project = {
  name: string
  blurb: string
  description: string
  stars?: number
  tags: string[]
  repo: string
  live?: string
  year: string
  featured?: boolean
  /** Screenshots from the project's repo, in public/work. The first is the cover. */
  shots?: Shot[]
}

export const projects: Project[] = [
  {
    name: "Blink",
    blurb: "Desktop Jellyfin client",
    description:
      "A modern, cross-platform Jellyfin client built with Tauri and React. Direct-plays almost anything, reads Dolby Vision, Atmos and HDR10+ metadata, handles multiple servers, queues and intro skipping, all in a calm, minimal UI.",
    stars: 1175,
    tags: ["Tauri", "React", "TypeScript", "Rust"],
    repo: "https://github.com/prayag17/Blink",
    shots: [
      { src: "/work/blink-home.webp", alt: "Blink home screen with a featured film and library shelves" },
      { src: "/work/blink-title-movie.webp", alt: "Blink film page with audio, video and subtitle track pickers" },
      { src: "/work/blink-title-show.webp", alt: "Blink series page" },
      { src: "/work/blink-episodes.webp", alt: "Blink episode list for a season" },
      { src: "/work/blink-playback.webp", alt: "Blink video player during playback" },
    ],
    featured: true,
    year: "2022",
  },
  {
    name: "BazaarV8",
    year: "2026",
    blurb: "Live stock market game",
    description:
      "A live trading game for Bulls & Bears PDEU. Every player starts with ₹5,00,000 and trades a simulated market that ticks every second: long and short, market and limit orders, IPOs, news that moves prices and a live leaderboard for the auditorium screen. Three apps: the player app, an organiser panel and an Express + Socket.IO engine.",
    tags: ["React", "TanStack", "Socket.IO", "Express", "PostgreSQL"],
    repo: "https://github.com/Bulls-Bears-PDEU/bazaarV8-frontend",
    featured: true,
    shots: [
      { src: "/work/bazaar-dashboard.webp", alt: "Bazaar player dashboard with net worth, holdings and the Bazaar index chart" },
      { src: "/work/bazaar-stock.webp", alt: "Bazaar stock page with a candlestick chart and trade ticket" },
      { src: "/work/bazaar-portfolio.webp", alt: "Bazaar portfolio with net worth over time and sector allocation" },
      { src: "/work/bazaar-live-leaderboard.webp", alt: "Bazaar live leaderboard for the projector" },
      { src: "/work/bazaar-admin-market.webp", alt: "Bazaar organiser panel with market controls and sentiment" },
    ],
  },
  {
    name: "JellySkin",
    year: "2020",
    blurb: "Theme for Jellyfin web",
    description:
      "A vibrant, minimal and admittedly over-engineered CSS theme with custom icons. One @import line restyles a whole server, and it ships through npm and jsDelivr.",
    stars: 1022,
    tags: ["SCSS", "CSS", "npm"],
    repo: "https://github.com/prayag17/JellySkin",
    live: "https://prayag17.github.io/JellySkin",
  },
  {
    name: "TierwiseAgents",
    year: "2026",
    blurb: "Claude Code plugin",
    description:
      "Routes each piece of development work to the cheapest model tier that can do it well: a top model plans, mid models build and review, small models do chores, and a script gates every push.",
    tags: ["Python", "AI agents", "Claude Code"],
    repo: "https://github.com/prayag17/TierwiseAgents",
    shots: [{ src: "/work/tierwise-banner.webp", alt: "TierwiseAgents banner: the right model for every job" }],
  },
  {
    name: "Ledgerline",
    year: "2026",
    blurb: "Payments on a double-entry ledger",
    description:
      "Idempotent transfers, a transactional outbox for signed webhooks, risk checks under row locks and a nightly reconciliation job, with Postgres enforcing the invariants itself.",
    tags: ["Fastify", "PostgreSQL", "TypeScript"],
    repo: "https://github.com/prayag17/Ledgerline",
  },
  {
    name: "JellyFlix",
    year: "2020",
    blurb: "Netflix-style Jellyfin",
    description: "Jellyfin, but it looks, feels and smells like Netflix. A full visual rework in pure CSS.",
    stars: 303,
    tags: ["CSS"],
    repo: "https://github.com/prayag17/JellyFlix",
    live: "https://prayag17.github.io/JellyFlix/",
    shots: [
      { src: "/work/jellyflix-home.webp", alt: "JellyFlix home screen styled like Netflix" },
      { src: "/work/jellyflix-title-movie.webp", alt: "JellyFlix film page" },
      { src: "/work/jellyflix-tv.webp", alt: "JellyFlix TV shows library" },
      { src: "/work/jellyflix-episodes.webp", alt: "JellyFlix episode list" },
    ],
  },
  {
    name: "MastersTrack",
    year: "2026",
    blurb: "Local-first application planner",
    description:
      "A privacy-first tracker for Masters applications. Everything runs locally: Next.js, Postgres, a Playwright scraper and a local LLM through Ollama.",
    tags: ["Next.js", "Prisma", "Ollama"],
    repo: "https://github.com/prayag17/masters-tracker",
    live: "https://masters-tracker-alpha.vercel.app",
  },
]

export const hackathons = [
  {
    event: "Odoo Hackathon",
    year: "2026",
    title: "TransitOps",
    description:
      "A fleet operations platform: vehicles, drivers, trip dispatch with business-rule validation, maintenance, fuel and expense tracking, and per-vehicle ROI analytics, behind role-based access.",
    tags: ["React 19", "TanStack", "Express 5", "PostgreSQL", "Better Auth"],
    repo: "https://github.com/prayag17/Odoo_Hackathon_2026",
  },
  {
    event: "ET AI Hackathon",
    year: "2026",
    title: "Ahmedabad AQI Forecasting",
    description:
      "1 km-resolution air-quality forecasts for 502 grid cells at 24, 48 and 72 hours, from a LightGBM model, paired with GRAP-style civic advisories on a live MapLibre heatmap.",
    tags: ["LightGBM", "FastAPI", "MapLibre", "React"],
    repo: "https://github.com/prayag17/ET_AI_Hackathon_2026",
    shot: { src: "/work/aqi-map.webp", alt: "Interpolated AQI for each 1 km cell of Ahmedabad, with sensor readings" },
  },
  {
    event: "AWS Workshop",
    year: "2026",
    title: "Workshop build",
    description: "A TypeScript project built during the AWS workshop. Write-up coming soon.",
    tags: ["TypeScript", "AWS"],
    repo: "https://github.com/prayag17/AWS_Workshop_2026",
  },
]

// The journey, newest first. Add education or work entries here.
export const timeline = [
  { date: "Nov 2026", title: "TierwiseAgents & Ledgerline", body: "AI agent orchestration, and payments infrastructure done properly." },
  { date: "2026", title: "BazaarV8", body: "A live stock market game for Bulls & Bears PDEU, built for a room full of traders." },
  { date: "2026", title: "Hackathon season", body: "The Odoo Hackathon, the ET AI Hackathon and an AWS workshop, all in one year." },
  { date: "Mar 2022", title: "Started Blink", body: "A desktop Jellyfin client that grew past a thousand stars." },
  { date: "Apr 2021", title: "Jellyfin-Icons", body: "Swappable icon styles for the Jellyfin web client." },
  { date: "Nov 2020", title: "JellyFlix", body: "Jellyfin, reimagined as Netflix, in pure CSS." },
  { date: "Sep 2020", title: "JellySkin", body: "The theme that started it all, now past a thousand stars." },
  { date: "2019", title: "Hello, world", body: "First repository on GitHub." },
]

export const tools = [
  { group: "Languages", items: ["TypeScript", "Python", "Rust", "Java", "SCSS"] },
  { group: "Interfaces", items: ["React", "Next.js", "Tauri", "Tailwind CSS", "shadcn/ui"] },
  { group: "Backend & data", items: ["Node.js", "Fastify", "FastAPI", "PostgreSQL", "Prisma"] },
  { group: "Also", items: ["Claude Code", "Ollama", "Docker", "Linux", "Jellyfin"] },
]
