# Kaki Hari Satya Srikanth — Editorial Portfolio

A Next.js (App Router, TypeScript, Tailwind CSS, MDX) personal portfolio inspired by monochrome editorial print-magazine design (`KH.` monogram, warm archival `#F6F4EF` canvas, `#111110` ink, `Instrument Serif` + `Inter` + `JetBrains Mono`).

## Structure

- `src/app/page.tsx` — Cover hero, HackBoats experience summary, Personal Selected Works, Personal Repository Index, Engineering Journal preview, and Profile & Disciplines.
- `src/app/internship/page.tsx` — Dedicated HackBoats Internship page showcasing your 10-month SPE Student internship (March–December 2026) and the 23 HackBoats-LMS projects.
- `src/app/works/[slug]/page.tsx` — Dedicated case study pages for featured Personal and HackBoats projects (`Trade`, `ai-caller`, `Stock-Charts`, `HR-Portal`, `Voice-Note-App`, `Polyfill-Pal`, `1-2-1 Conclave`, `Myra`, `internX`, `Traction`).
- `src/app/notes/page.tsx` & `src/app/notes/[slug]/page.tsx` — MDX-powered field notes index and article reader.
- `src/data/profile.ts` & `src/data/projects.ts` — Profile metadata, capabilities, featured case studies, and repository ledger.
- `content/notes/*.mdx` — Markdown/MDX essays rendered statically via `next-mdx-remote`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Verification

```bash
npm run lint
npm run build
npm run start
```
