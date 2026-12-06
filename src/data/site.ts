// Everything the site says lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Prayag",
  role: "ICT student at PDEU & open-source builder",
  github: "https://github.com/prayag17",
  githubHandle: "prayag17",
  // Put your photo at public/photo.jpg (an upper-body shot, roughly 4:5) and
  // set this to "/photo.jpg". Until then the hero shows a dithered placeholder.
  photo: null as string | null,
  // Fill these in to show them in the contact section. Leave empty to hide.
  email: "prayagprajapti.17@gmail.com",
  linkedin: "https://www.linkedin.com/in/prayag-prajapati",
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
      "A live stock-market game for Bulls & Bears PDEU, where I led the build as Tech & IT Head and wrote the engine. 200+ players trade at once on one-second price ticks from a Geometric Brownian Motion model: market and limit orders, long and short with margin, IPOs and market-moving news. Settlement runs in PL/pgSQL with fixed lock ordering, so concurrent orders can't double-spend or deadlock.",
    tags: ["TypeScript", "Express", "Socket.IO", "PostgreSQL", "PL/pgSQL", "React"],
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
    shots: [
      {
        src: "/work/aqi-app.webp",
        alt: "The forecast app: Ahmedabad's 1 km AQI grid on a dark map, with a cell's 72-hour forecast and a timeline scrubber",
      },
      { src: "/work/aqi-map.webp", alt: "Interpolated AQI for each 1 km cell of Ahmedabad, with sensor readings" },
    ],
  },
  {
    event: "Smart India Hackathon",
    year: "2026",
    title: "SatQuery AI",
    description:
      "An agentic assistant for ISRO/SAC that routes satellite-image questions to fine-tuned models and answers in 22 Indian languages: 73.7% grounding accuracy on DIOR-RSVG, 83% change detection, 84.7% optical–SAR matching. The API runs on a self-hosted Raspberry Pi 5 with ARM64 builds from GitHub Actions.",
    tags: ["Python", "FastAPI", "PyTorch", "React", "Docker"],
    repo: "https://github.com/divyptl/SIH-2026",
    shots: [
      {
        src: "/work/satquery-home.webp",
        alt: "SatQuery AI: drop in one or two satellite images and ask a question in any of 22 Indian languages",
      },
    ],
  },
  {
    event: "AWS Workshop",
    year: "2026",
    title: "Cloud infrastructure, in two days",
    description:
      "A two-day hands-on AWS workshop I designed and ran with Encode PDEU and the ACM Student Chapter, taking 80+ students from EC2 and S3 to Lambda, API Gateway and Cognito.",
    tags: ["AWS", "EC2", "Lambda", "API Gateway", "Cognito"],
    repo: "https://github.com/prayag17/AWS_Workshop_2026",
  },
]

// The journey, newest first. Add education or work entries here.
export const timeline = [
  { date: "Nov 2026", title: "TierwiseAgents & Ledgerline", body: "AI agent orchestration, and payments infrastructure done properly." },
  { date: "Oct 2026", title: "SatQuery AI, Smart India Hackathon", body: "Satellite-image Q&A in 22 languages for ISRO/SAC." },
  { date: "Mar 2026", title: "BazaarV8", body: "A live stock-market game for 200+ concurrent players, built for Bulls & Bears PDEU." },
  { date: "2026", title: "Hackathon season", body: "The Odoo Hackathon and the ET AI Hackathon, plus a two-day AWS workshop for 80+ students." },
  { date: "2025", title: "Technical Head, GDG & GfG PDEU", body: "Designed and ran workshops on AWS, GCP, the MERN stack and Docker." },
  { date: "2025", title: "Tech & IT Head, Bulls and Bears", body: "Leading the tech for PDEU's finance club, and the BazaarV8 build." },
  { date: "2024", title: "B.Tech ICT at PDEU", body: "Information and Communication Technology, class of 2028. CGPA 9.35." },
  { date: "Mar 2022", title: "Started Blink", body: "A desktop Jellyfin client that grew past a thousand stars." },
  { date: "Feb 2022", title: "Home lab", body: "A Raspberry Pi 5 running 12 containers behind Nginx, reachable only over Tailscale." },
  { date: "Apr 2021", title: "Jellyfin-Icons", body: "Swappable icon styles for the Jellyfin web client." },
  { date: "Nov 2020", title: "JellyFlix", body: "Jellyfin, reimagined as Netflix, in pure CSS." },
  { date: "Sep 2020", title: "JellySkin", body: "The theme that started it all, now past a thousand stars." },
  { date: "2019", title: "Hello, world", body: "First repository on GitHub." },
]

export const tools = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Java", "Python", "SQL", "C", "HTML/CSS", "SCSS", "Rust"] },
  { group: "Frontend", items: ["React", "TanStack", "Next.js", "Tauri", "Tailwind CSS", "shadcn/ui", "Flet"] },
  { group: "Backend", items: ["Node.js", "Express", "Fastify", "Socket.IO", "Django", "FastAPI"] },
  { group: "Data", items: ["PostgreSQL", "PL/pgSQL", "MongoDB", "SQLite", "Prisma"] },
  { group: "AWS", items: ["EC2", "S3", "Lambda", "API Gateway", "Cognito"] },
  { group: "GCP", items: ["Cloud Run", "Compute Engine", "Cloud Storage"] },
  { group: "Infrastructure", items: ["Docker", "CI/CD with GitHub Actions", "Nginx", "Tailscale", "Cloudflare", "Debian", "Git"] },
  { group: "Also", items: ["PyTorch", "LightGBM", "Ollama", "Claude Code", "k6", "Jellyfin"] },
]
