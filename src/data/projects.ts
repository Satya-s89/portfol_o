export type ProjectCategory =
  | "AI & Vision"
  | "Full-Stack"
  | "Real-Time"
  | "Tooling";

export type ProjectSource = "Personal" | "HackBoats";

export type InternshipDomain =
  | "EdTech & Assessment"
  | "Healthcare & Biometrics"
  | "Commerce & Operations"
  | "Networking & Events";

export type PlateVariant =
  | "trade"
  | "ai-caller"
  | "stock-charts"
  | "hr-portal"
  | "voice-notes"
  | "polyfill-pal"
  | "conclave"
  | "myra"
  | "internx"
  | "traction";

export interface FeaturedProject {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  source: ProjectSource;
  category: ProjectCategory;
  plate: PlateVariant;
  plateCaption: string;
  summary: string;
  overview: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
}

export interface PersonalArchiveProject {
  name: string;
  year: string;
  category: ProjectCategory;
  language: string;
  summary: string;
  repoUrl: string;
}

export interface InternshipRepoProject {
  name: string;
  year: string;
  domain: InternshipDomain;
  language: string;
  summary: string;
  repoUrl: string;
  caseStudySlug?: string;
}

/**
 * Personal flagship builds shown on the Home page (/)
 */
export const PERSONAL_FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "trade",
    index: "01",
    title: "Trade (TradeBro)",
    subtitle: "Student Stock Market Learning & Paper-Trading Simulator",
    year: "2026",
    source: "Personal",
    category: "Full-Stack",
    plate: "trade",
    plateCaption: "PLATE 01 — NEXT.JS 16 · PRISMA MONGODB · PAPER-TRADING ENGINE",
    summary:
      "Inclusive paper-trading simulator and learning hub for both 18+ and under-18 learners—all you need is interest to create an account and start practicing.",
    overview:
      "TradeBro is built for both 18+ and under-18 learners—anyone with an interest in markets can create a free account and learn safely with zero real-money risk or external API keys. Its built-in simulation engine generates live-ticking quotes and 7D/30D/90D series across 18+ Indian and US equities, paired with an interactive learning hub awarding virtual cash for completed lessons.",
    architecture:
      "Built on Next.js 16 App Router, TypeScript, Tailwind CSS v4, and Prisma ORM backed by MongoDB (`User`, `AccountWallet`, `Holding`, `Order`, `Transaction`, `WatchlistItem`, `LessonProgress`). Order execution uses `prisma.$transaction` with idempotency keys, limit share locking, `jose` HTTP-only cookies, `zod` validation, and Vitest unit/API tests.",
    highlights: [
      "Open to both 18+ and under-18 learners—create an account and learn with virtual cash and zero financial risk.",
      "Market and Limit order execution backed by `prisma.$transaction` and idempotency keys.",
      "Built-in simulated market engine for 18+ Indian & US equities (7D / 30D / 90D charts).",
      "Interactive `/learn` hub with 6 lessons, sandboxes, dictionary, and +₹250 quiz rewards.",
    ],
    stack: ["Next.js 16", "TypeScript", "Prisma", "MongoDB", "Vitest"],
    repoUrl: "https://github.com/Satya-s89/Trade",
  },
  {
    slug: "ai-caller",
    index: "02",
    title: "ai-caller",
    subtitle: "Real-Time Telugu AI Voice Phone Agent",
    year: "2026",
    source: "Personal",
    category: "AI & Vision",
    plate: "ai-caller",
    plateCaption: "PLATE 02 — TWILIO SIP → LIVEKIT → SARVAM VOICE PIPELINE",
    summary:
      "Real-time Telugu & Tanglish AI phone agent over Twilio SIP, LiveKit, Sarvam, and Groq.",
    overview:
      "ai-caller bridges conventional PSTN telephony with low-latency conversational AI. Incoming calls route from Twilio into a LiveKit SIP room, where speech is transcribed, reasoned over by a 70B parameter LLM, and synthesized back into natural Indian Telugu audio in real time.",
    architecture:
      "The agent orchestrates a streaming pipeline—Twilio SIP → LiveKit → Sarvam saarika:v2.5 (Telugu STT) → Groq Llama 3.3 70B → Sarvam bulbul:v2 (Telugu TTS)—paired with a local dashboard displaying call history and live transcripts.",
    highlights: [
      "End-to-end PSTN phone call handling via Twilio + LiveKit SIP bridge.",
      "Indic-optimized Telugu & Tanglish speech recognition and synthesis via Sarvam.",
      "Sub-second conversational reasoning powered by Groq Llama 3.3 70B.",
      "Call history and transcript inspection dashboard.",
    ],
    stack: ["Python", "LiveKit", "Twilio SIP", "Sarvam AI", "Groq"],
    repoUrl: "https://github.com/Satya-s89/ai-caller",
  },
  {
    slug: "stock-charts",
    index: "03",
    title: "Stock-Charts",
    subtitle: "Real-Time Candlestick Market Streaming App",
    year: "2025",
    source: "Personal",
    category: "Real-Time",
    plate: "stock-charts",
    plateCaption: "PLATE 03 — WEBSOCKET TICK STREAM & OHLC RENDERER",
    summary:
      "Live Finnhub candlestick streaming over FastAPI WebSockets into TradingView Lightweight Charts.",
    overview:
      "Designed for low-latency financial visualization, Stock-Charts pairs a reactive TypeScript frontend with an asynchronous Python FastAPI streaming backend to render interactive candlestick and volume charts across multiple timeframes.",
    architecture:
      "FastAPI maintains persistent WebSocket connections and proxies real-time Finnhub price feeds to the React + Vite client, where TradingView Lightweight Charts handles high-FPS canvas rendering across 1h, 1D, 1W, 1M, and 1Y intervals.",
    highlights: [
      "Bi-directional WebSocket price streaming with minimal frame overhead.",
      "Interactive candlestick + volume overlays via TradingView Lightweight Charts.",
      "Dynamic ticker symbol search and multi-timeframe interval switching.",
      "Clean separation between async Python market ingestion and TypeScript UI.",
    ],
    stack: ["FastAPI", "WebSockets", "React", "TypeScript", "TradingView"],
    repoUrl: "https://github.com/Satya-s89/Stock-Charts",
  },
  {
    slug: "hr-portal",
    index: "04",
    title: "HR-Portal",
    subtitle: "Role-Based MERN Workforce & Payroll Operations Suite",
    year: "2026",
    source: "Personal",
    category: "Full-Stack",
    plate: "hr-portal",
    plateCaption: "PLATE 04 — MULTI-ROLE MERN WORKFLOW ARCHITECTURE",
    summary:
      "Multi-role MERN HR suite for attendance, leave approvals, payroll, and onboarding.",
    overview:
      "HR-Portal unifies internal company operations into a single role-authenticated system supporting Admin, Manager, and Employee views. From daily check-in/check-out attendance to structured onboarding checklists and recruitment pipelines, every workflow persists to MongoDB.",
    architecture:
      "A decoupled REST architecture with an Express + MongoDB backend enforcing JWT role-based permissions and a React frontend deployed to Vercel.",
    highlights: [
      "Granular Admin, Manager, and Employee role-based access control.",
      "Employee directory, attendance check-in/out, and time-off approval flows.",
      "Payroll management, performance reviews, and onboarding/offboarding checklists.",
      "Built-in job postings and recruitment tracking.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    repoUrl: "https://github.com/Satya-s89/HR-Portal",
  },
  {
    slug: "voice-note-app",
    index: "05",
    title: "Voice-Note-App",
    subtitle: "Real-Time Browser Speech-to-Text Studio",
    year: "2026",
    source: "Personal",
    category: "Real-Time",
    plate: "voice-notes",
    plateCaption: "PLATE 05 — WEB SPEECH API LIVE TRANSCRIPTION",
    summary:
      "Voice-first notes studio with real-time Web Speech API transcription and local persistence.",
    overview:
      "Voice-Note-App removes friction between spoken thought and structured notes. Using the browser's native Web Speech API, users record voice memos that transcribe live on screen and save automatically to local storage.",
    architecture:
      "Engineered with React and Tailwind CSS around continuous SpeechRecognition event streams, paired with real-time title/content filtering, inline editing, and light/dark editorial themes.",
    highlights: [
      "Zero-backend instant speech-to-text via the Web Speech API.",
      "Editable transcripts with full-text search across saved notes.",
      "Automatic local storage persistence across sessions.",
      "Responsive layout with adaptive light and dark themes.",
    ],
    stack: ["React", "Tailwind CSS", "Web Speech API", "LocalStorage"],
    repoUrl: "https://github.com/Satya-s89/Voice-Note-App",
  },
  {
    slug: "polyfill-pal",
    index: "06",
    title: "Polyfill-Pal",
    subtitle: "ESLint Baseline Browser Compatibility Analyzer",
    year: "2025",
    source: "Personal",
    category: "Tooling",
    plate: "polyfill-pal",
    plateCaption: "PLATE 06 — AST STATIC ANALYSIS AGAINST WEB-FEATURES",
    summary:
      "ESLint plugin inspecting ASTs to flag JS APIs lacking 'Widely available' Baseline support.",
    overview:
      "Modern web APIs ship rapidly across engines, making cross-browser compatibility easy to overlook. Polyfill-Pal integrates directly into a developer's ESLint pipeline to catch emerging or limited-support web features before they reach production.",
    architecture:
      "Maps AST identifiers and member expressions against the official web-features Baseline dataset, surfacing actionable lint warnings with clear compatibility status and companion documentation.",
    highlights: [
      "Static AST inspection integrated into standard flat ESLint configs.",
      "Backed by the official web-platform-dx/web-features Baseline dataset.",
      "Distinguishes 'Widely available' features from emerging/limited APIs.",
      "Paired with a dedicated Polyfill-Pal documentation site.",
    ],
    stack: ["JavaScript", "ESLint", "AST", "web-features"],
    repoUrl: "https://github.com/Satya-s89/Polyfill-Pal",
  },
];

/**
 * Featured HackBoats-LMS internship case studies shown on /internship and /works/[slug]
 */
export const INTERNSHIP_FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "1-2-1-conclave",
    index: "01",
    title: "1-2-1 Conclave",
    subtitle: "HackBoats — Real-Time Round-Based Business Networking Platform",
    year: "2026",
    source: "HackBoats",
    category: "Full-Stack",
    plate: "conclave",
    plateCaption: "PLATE 01 — HACKBOATS-LMS · LIVE ROUNDS + TABLE ASSIGNMENTS",
    summary:
      "Round-based business networking platform with live round controls, Excel imports, and table referrals.",
    overview:
      "Built under the HackBoats-LMS organization, 1-2-1 Conclave orchestrates structured, round-based business networking events. Organizers control live rounds (Start, Pause, Stop) and import captains, members, and table assignments in bulk from Excel/CSV spreadsheets while attendees see real-time table rosters and exchange private networking referrals.",
    architecture:
      "Engineered with Next.js App Router, React 19, Tailwind CSS v4, Prisma ORM with PostgreSQL (`@prisma/adapter-pg`), Auth.js / NextAuth v5 with Google OAuth, Supabase real-time broadcasts, `xlsx` spreadsheet ingestion, and `jspdf` / `jspdf-autotable` report exports.",
    highlights: [
      "Real-time Admin Console to Start, Pause, Stop, and reset live networking rounds.",
      "Bulk Excel (.xlsx / .csv) import for members, captains, and table slot assignments.",
      "Live attendee dashboard showing active table mates and private table referrals.",
      "PostgreSQL persistence via Prisma ORM, Google OAuth (NextAuth v5), and PDF exports.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth v5"],
    repoUrl: "https://github.com/HackBoats-LMS/1-2-1-conclave",
  },
  {
    slug: "myra",
    index: "02",
    title: "Myra",
    subtitle: "HackBoats — Full-Stack Commerce, Payments & Notifications App",
    year: "2026",
    source: "HackBoats",
    category: "Full-Stack",
    plate: "myra",
    plateCaption: "PLATE 02 — HACKBOATS-LMS · RAZORPAY + RESEND + PRISMA",
    summary:
      "Next.js commerce and notifications app with Razorpay checkout, Prisma, Resend, and Web Push.",
    overview:
      "Myra integrates modern commerce and user-engagement infrastructure into a single smooth-scrolling Next.js application—combining authenticated accounts, payment processing, email workflows, and push notifications.",
    architecture:
      "Constructed with Next.js, TypeScript, Prisma + PostgreSQL, Supabase client utilities, Razorpay payment gateway, Resend with React Email templates, Zod validation, and Lenis smooth scroll.",
    highlights: [
      "End-to-end Razorpay payment integration with Zod-validated server routes.",
      "Transactional email delivery via Resend and React Email components.",
      "Web Push notifications and NextAuth + bcryptjs authentication.",
      "Smooth editorial scrolling with Lenis and deployed live on Vercel.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "Razorpay", "Resend"],
    repoUrl: "https://github.com/HackBoats-LMS/myra",
  },
  {
    slug: "internx",
    index: "03",
    title: "internX",
    subtitle: "HackBoats — Student Training, Exam & Enrollment Platform",
    year: "2026",
    source: "HackBoats",
    category: "Full-Stack",
    plate: "internx",
    plateCaption: "PLATE 03 — HACKBOATS-LMS · PRISMA + RAZORPAY + EXAM PORTAL",
    summary:
      "Full-stack Next.js student registration, course enrollment, Razorpay billing, and online exam platform.",
    overview:
      "Built at HackBoats, internX unifies student onboarding, course discovery, paid enrollments and renewals, live assessments, and administrative oversight into a single Next.js application.",
    architecture:
      "Constructed with Next.js 15, React 19, Tailwind CSS v4, PostgreSQL via Prisma ORM (`User`, `StudentRegistration`, `Course`, `Enrollment`, `PaymentTransaction`), MongoDB/Mongoose, Redis (`ioredis`), NextAuth + `jose` sessions, Razorpay payments, and `xlsx` reporting across `/dashboard`, `/exam`, and `/admin`.",
    highlights: [
      "Full course enrollment & timed renewal lifecycle backed by Prisma PostgreSQL.",
      "Razorpay checkout integration with receipt generation and transaction audit trail.",
      "Dedicated student `/dashboard`, assessment `/exam`, and `/admin` management consoles.",
      "Redis caching, `zod` schema validation, and `framer-motion` / `ogl` visual polish.",
    ],
    stack: ["Next.js 15", "TypeScript", "Prisma", "Razorpay", "Redis"],
    repoUrl: "https://github.com/HackBoats-LMS/internX",
  },
  {
    slug: "traction",
    index: "04",
    title: "Traction",
    subtitle: "HackBoats — Geospatial Atlas & Sustainability Analytics Platform",
    year: "2026",
    source: "HackBoats",
    category: "Full-Stack",
    plate: "traction",
    plateCaption: "PLATE 04 — HACKBOATS-LMS · LEAFLET ATLAS + RECHARTS + EXPORTS",
    summary:
      "Next.js 16 geospatial atlas, sustainability green-tool, and Recharts analytics suite backed by MongoDB.",
    overview:
      "Traction pairs an interactive location-intelligence atlas with sustainability workflows and visual reporting—allowing users to explore clustered store/site maps, run green-tool analyses, and export structured reports.",
    architecture:
      "Built with Next.js 16, React 19, Tailwind CSS v4, MongoDB/Mongoose, Zustand state management, `leaflet` + `react-leaflet-cluster` mapping (`/atlas`), `recharts` visualizations, `/green-tool` modules, and `jspdf` / `html-to-image` / `xlsx` export pipelines.",
    highlights: [
      "Interactive clustered geospatial `/atlas` powered by Leaflet and `react-leaflet-cluster`.",
      "Dedicated `/green-tool` workflows and `recharts` operational analytics.",
      "One-click export to PDF (`jspdf`), spreadsheets (`xlsx`), and PNG (`html-to-image`).",
      "MongoDB persistence via Mongoose, Zustand state, and `jose` JWT auth.",
    ],
    stack: ["Next.js 16", "TypeScript", "MongoDB", "Leaflet", "Recharts"],
    repoUrl: "https://github.com/HackBoats-LMS/Traction",
  },
];

export const ALL_FEATURED_PROJECTS: FeaturedProject[] = [
  ...PERSONAL_FEATURED_PROJECTS,
  ...INTERNSHIP_FEATURED_PROJECTS,
];

/**
 * Additional personal GitHub repositories shown in the Home page ledger
 */
export const PERSONAL_ARCHIVE_PROJECTS: PersonalArchiveProject[] = [
  {
    name: "Urban-Wander",
    year: "2025",
    category: "AI & Vision",
    language: "HTML / JS / Gemini AI",
    summary:
      "AI-powered unified travel planner and tourist guide chatbot built with HTML, CSS, JavaScript, and the Gemini API.",
    repoUrl: "https://github.com/Satya-s89/Urban-Wander",
  },
  {
    name: "phiface",
    year: "2026",
    category: "AI & Vision",
    language: "JavaScript",
    summary:
      "Private, browser-local facial ratio, Golden Ratio (φ) symmetry, and textured facial replica app powered by MediaPipe.",
    repoUrl: "https://github.com/Satya-s89/phiface",
  },
  {
    name: "Attendance-Management-System-with-Web-Cam",
    year: "2026",
    category: "AI & Vision",
    language: "Python",
    summary:
      "Bulk multi-face webcam attendance scanner backed by dlib facial recognition and MongoDB Atlas with CSV/Excel daily reports.",
    repoUrl: "https://github.com/Satya-s89/Attendance-Management-System-with-Web-Cam",
  },
  {
    name: "QR_Generator",
    year: "2026",
    category: "Full-Stack",
    language: "JavaScript / Python",
    summary: "QR code generation studio powered by a Python Flask API and React frontend.",
    repoUrl: "https://github.com/Satya-s89/QR_Generator",
  },
  {
    name: "portfol_o",
    year: "2026",
    category: "Full-Stack",
    language: "TypeScript",
    summary:
      "Monochrome editorial personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and MDX.",
    repoUrl: "https://github.com/Satya-s89/portfol_o",
  },
  {
    name: "LMS",
    year: "2026",
    category: "Full-Stack",
    language: "TypeScript",
    summary: "Learning Management System web application built with TypeScript.",
    repoUrl: "https://github.com/Satya-s89/LMS",
  },
  {
    name: "Next-js-projects",
    year: "2025",
    category: "Full-Stack",
    language: "JavaScript",
    summary: "Collection of Next.js experiments and full-stack UI builds.",
    repoUrl: "https://github.com/Satya-s89/Next-js-projects",
  },
  {
    name: "DataFlow",
    year: "2025",
    category: "Full-Stack",
    language: "JavaScript",
    summary: "React and Vite frontend application exploring structured data interfaces.",
    repoUrl: "https://github.com/Satya-s89/DataFlow",
  },
  {
    name: "Polyfill-Pal-Documentation",
    year: "2025",
    category: "Tooling",
    language: "HTML",
    summary: "Companion documentation site for the Polyfill-Pal ESLint Baseline compatibility plugin.",
    repoUrl: "https://github.com/Satya-s89/Polyfill-Pal-Documentation",
  },
  {
    name: "fullstack-docker-app",
    year: "2025",
    category: "Tooling",
    language: "JavaScript / Docker",
    summary: "Containerized full-stack application setup for reproducible local and cloud environments.",
    repoUrl: "https://github.com/Satya-s89/fullstack-docker-app",
  },
  {
    name: "Twitter-Bot-using-Python",
    year: "2025",
    category: "Tooling",
    language: "Python",
    summary: "Automated Python scripting workflow for scheduled social media publishing.",
    repoUrl: "https://github.com/Satya-s89/Twitter-Bot-using-Python",
  },
];

/**
 * HackBoats-LMS organization repositories (10-month internship, 23 projects total)
 */
export const INTERNSHIP_PROJECTS: InternshipRepoProject[] = [
  {
    name: "garmet_img",
    year: "2026",
    domain: "Commerce & Operations",
    language: "TypeScript",
    summary:
      "Next.js garment imaging & generative AI workflow integrating @google/genai, AWS S3, Sharp image processing, and Prisma.",
    repoUrl: "https://github.com/HackBoats-LMS/garmet_img",
  },
  {
    name: "internX",
    year: "2026",
    domain: "EdTech & Assessment",
    language: "TypeScript",
    summary:
      "Student training, Razorpay enrollment, and online exam platform built with Next.js, Prisma, and Redis.",
    repoUrl: "https://github.com/HackBoats-LMS/internX",
    caseStudySlug: "internx",
  },
  {
    name: "myra",
    year: "2026",
    domain: "Commerce & Operations",
    language: "TypeScript",
    summary:
      "Full-stack Next.js commerce and notifications app with Razorpay, Resend, Prisma, and Web Push.",
    repoUrl: "https://github.com/HackBoats-LMS/myra",
    caseStudySlug: "myra",
  },
  {
    name: "neuro",
    year: "2026",
    domain: "Healthcare & Biometrics",
    language: "TypeScript / CSS",
    summary: "Responsive web application shipped during the HackBoats internship.",
    repoUrl: "https://github.com/HackBoats-LMS/neuro",
  },
  {
    name: "attendance",
    year: "2026",
    domain: "Healthcare & Biometrics",
    language: "TypeScript",
    summary:
      "Biometric face recognition attendance verification app using @vladmandic/human, AWS S3, and Prisma.",
    repoUrl: "https://github.com/HackBoats-LMS/attendance",
  },
  {
    name: "dental_clinic_management_system",
    year: "2026",
    domain: "Healthcare & Biometrics",
    language: "TypeScript",
    summary:
      "Patient, doctor, and staff management system with QR check-in, Prisma + PostgreSQL, and XLSX export.",
    repoUrl: "https://github.com/HackBoats-LMS/dental_clinic_management_system",
  },
  {
    name: "Water_Purifier",
    year: "2026",
    domain: "Commerce & Operations",
    language: "TypeScript",
    summary: "Service tracking and customer maintenance portal for water purifier operations.",
    repoUrl: "https://github.com/HackBoats-LMS/Water_Purifier",
  },
  {
    name: "dental_clinic_management_system-1",
    year: "2026",
    domain: "Healthcare & Biometrics",
    language: "TypeScript",
    summary: "Companion iteration of the dental clinic management platform for doctors, patients, and staff.",
    repoUrl: "https://github.com/HackBoats-LMS/dental_clinic_management_system-1",
  },
  {
    name: "datafromdoctor",
    year: "2026",
    domain: "Healthcare & Biometrics",
    language: "TypeScript",
    summary: "Structured clinical data intake and doctor record portal.",
    repoUrl: "https://github.com/HackBoats-LMS/datafromdoctor",
  },
  {
    name: "1-2-1-conclave",
    year: "2026",
    domain: "Networking & Events",
    language: "TypeScript",
    summary:
      "Real-time round-based business networking platform with live round controls, Excel imports, and referrals.",
    repoUrl: "https://github.com/HackBoats-LMS/1-2-1-conclave",
    caseStudySlug: "1-2-1-conclave",
  },
  {
    name: "Hackathon",
    year: "2026",
    domain: "Networking & Events",
    language: "TypeScript",
    summary: "Hackathon registration and participant management platform.",
    repoUrl: "https://github.com/HackBoats-LMS/Hackathon",
  },
  {
    name: "quotation",
    year: "2026",
    domain: "Commerce & Operations",
    language: "TypeScript",
    summary: "Automated business quotation and estimate builder.",
    repoUrl: "https://github.com/HackBoats-LMS/quotation",
  },
  {
    name: "work_management_royal_interiors",
    year: "2026",
    domain: "Commerce & Operations",
    language: "TypeScript",
    summary: "Project execution and task management tool for interior contracting teams.",
    repoUrl: "https://github.com/HackBoats-LMS/work_management_royal_interiors",
  },
  {
    name: "LMS",
    year: "2026",
    domain: "EdTech & Assessment",
    language: "TypeScript",
    summary: "HackBoats Learning Management System for courses, cohorts, and student progress.",
    repoUrl: "https://github.com/HackBoats-LMS/LMS",
  },
  {
    name: "atoms",
    year: "2026",
    domain: "EdTech & Assessment",
    language: "TypeScript",
    summary: "Modular component and web application build deployed on Vercel.",
    repoUrl: "https://github.com/HackBoats-LMS/atoms",
  },
  {
    name: "internx-exam-platform",
    year: "2026",
    domain: "EdTech & Assessment",
    language: "TypeScript",
    summary: "Online exam and candidate evaluation platform deployed on Vercel.",
    repoUrl: "https://github.com/HackBoats-LMS/internx-exam-platform",
  },
  {
    name: "Traction",
    year: "2026",
    domain: "Commerce & Operations",
    language: "TypeScript",
    summary:
      "Geospatial Leaflet atlas, green-tool sustainability workflows, and Recharts analytics built with Next.js 16 and MongoDB.",
    repoUrl: "https://github.com/HackBoats-LMS/Traction",
    caseStudySlug: "traction",
  },
  {
    name: "bni-connect",
    year: "2026",
    domain: "Networking & Events",
    language: "TypeScript",
    summary: "Member networking and referral workflow application.",
    repoUrl: "https://github.com/HackBoats-LMS/bni-connect",
  },
  {
    name: "BNI_DASHBOARD",
    year: "2026",
    domain: "Networking & Events",
    language: "TypeScript",
    summary: "Chapter analytics and operations dashboard for BNI teams.",
    repoUrl: "https://github.com/HackBoats-LMS/BNI_DASHBOARD",
  },
  {
    name: "Hackboats-website",
    year: "2026",
    domain: "Commerce & Operations",
    language: "JavaScript",
    summary: "Official HackBoats web presence built with React, Framer Motion, OGL, and Tailwind.",
    repoUrl: "https://github.com/HackBoats-LMS/Hackboats-website",
  },
  {
    name: "hackboats",
    year: "2026",
    domain: "Commerce & Operations",
    language: "JavaScript",
    summary: "HackBoats web build deployed on Vercel.",
    repoUrl: "https://github.com/HackBoats-LMS/hackboats",
  },
  {
    name: "exam-platform",
    year: "2026",
    domain: "EdTech & Assessment",
    language: "TypeScript",
    summary: "Foundational online examination portal created in March 2026.",
    repoUrl: "https://github.com/HackBoats-LMS/exam-platform",
  },
];

export function getFeaturedProject(slug: string): FeaturedProject | undefined {
  return ALL_FEATURED_PROJECTS.find((project) => project.slug === slug);
}
