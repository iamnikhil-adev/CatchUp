<div align="center">

# CatchUp

### Forty-seven unread. One calm minute.

An AI summarizer for the group chats that bury you: it reads only what you ask it to, and hands back decisions, updates and action items.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6-2d3748?logo=prisma)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

[**Live preview**](https://catchup-chi-five.vercel.app) · [**Watch the splash screen**](https://catchup-chi-five.vercel.app/?splash=1) · [Dashboard](https://catchup-chi-five.vercel.app/dashboard)

![CatchUp hero](docs/screenshots/hero.jpg)

</div>

## Why CatchUp

High-volume group chats bury the few messages that matter. You come back to dozens of unread messages, lose time hunting for decisions, and reply late because gathering context is expensive.

CatchUp does one job: **catch you up, on your terms.**

- **User-triggered only.** Nothing runs in the background.
- **Groups and communities only.** Private 1-to-1 chats are excluded in both the UI and the API.
- **Scoped.** Summarize the last 8, 12 or 20 unread messages, or a window: last hour, last 3 hours, since last seen.
- **Structured.** Key updates, decisions, action items, and who said what only when it matters.

## See it

| Workspace | Summary |
| :---: | :---: |
| ![Workspace](docs/screenshots/workspace.jpg) | ![Summary](docs/screenshots/summary.jpg) |
| **Dashboard** | |
| ![Dashboard](docs/screenshots/dashboard.jpg) | |

## How it works

```mermaid
flowchart LR
    A([Open a group]) --> B[Pick a scope<br/>last N or time window]
    B --> C{{Tap Summarize unread}}
    C --> D[POST /api/summaries<br/>validated with Zod]
    D --> E[Fetch only the<br/>unread slice]
    E --> F{OPENAI_API_KEY set?}
    F -- yes --> G[OpenAI structured summary]
    F -- no --> H[Seeded demo summary]
    G --> I[Key updates · Decisions · Action items]
    H --> I
    I --> J[Thumbs up / down<br/>POST /api/feedback]
```

## Architecture

```mermaid
flowchart TB
    UI[Next.js App Router UI<br/>chat shell · summary panel · dashboard] --> API[Route handlers<br/>/api/summaries · /api/feedback]
    API --> LIB[lib/<br/>data · summary · fallback store]
    LIB -->|DATABASE_URL set| DB[(PostgreSQL via Prisma)]
    LIB -->|otherwise| MEM[(In-memory demo data)]
    LIB -->|OPENAI_API_KEY set| LLM[OpenAI API]
```

| Layer | Folder | Responsibility |
| --- | --- | --- |
| Pages and API | `app/` | App Router pages, loading and error states, route handlers |
| UI | `components/` | Chat shell, summary panel, sidebar, dashboard cards, splash and hero |
| Logic | `lib/` | Types, data access, fallback store, summarization |
| Data | `prisma/` | PostgreSQL schema, migrations, seed |

## By the numbers

Demo data shipped with the prototype (seeded, not real usage):

| Group | Type | Members | Unread |
| --- | --- | ---: | ---: |
| Launch Squad | Group | 118 | 8 |
| Residents Hub | Community | 342 | 7 |
| Open Source Guild | Group | 86 | 6 |
| Fest Operations | Group | 174 | 5 |

Metrics tracked on the dashboard, with the seeded values shown in the screenshot above:

| Metric | Seeded value |
| --- | ---: |
| Summary usage rate | 75% |
| Repeat usage rate | 33% |
| Estimated time saved | 19 min |
| Post-summary reply rate | 60% |
| Opt-out rate | 25% |
| Privacy complaints | 1 |
| Average summary latency | 1670 ms |

## Design

Dark theme called **Obsidian Garden**: warm black, deep emerald and bone as the two primaries, with vermilion used sparingly as the odd one out.

| Role | Colour |
| --- | --- |
| Background | `#0E0D0B` |
| Primary 1 (emerald) | `#268060` |
| Primary 2 (bone) | `#D8C8A0` |
| Odd accent (vermilion) | `#FF5B36` |

Type is Bodoni Moda for headings and Plus Jakarta Sans for body. Motion comes from [React Bits](https://github.com/DavidHDev/react-bits) (SplitText, CountUp, Aurora, SpotlightCard, ClickSpark, Noise, ShinyText, AnimatedContent), GSAP ScrollTrigger and Lenis smooth scrolling, plus a splash screen and skeleton loaders.

## Privacy

- Summaries are explicit user actions, never silent background work.
- Direct messages are out of scope for v1.
- "On-device mode (simulated)" is a clearly labelled demo toggle, not real local inference.
- The app says plainly when it is using seeded demo data.

## Getting started

Needs Node.js 20+. A PostgreSQL database and an OpenAI key are optional: without them the app falls back to seeded demo data.

```bash
git clone https://github.com/iamnikhil-adev/CatchUp.git
cd CatchUp
npm install
cp .env.example .env     # then edit it
npm run dev              # http://localhost:3000
```

| Variable | Required | Purpose |
| --- | :---: | --- |
| `DATABASE_URL` | No | PostgreSQL connection string (Neon recommended) |
| `OPENAI_API_KEY` | No | Enables real summaries |
| `OPENAI_MODEL` | No | Defaults to `gpt-4.1-mini` |

With a database:

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run seed
```

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS 3, React Bits, GSAP, Lenis |
| Data | PostgreSQL, Prisma 6 |
| AI | OpenAI API with Zod-validated structured output |

## License

[MIT](LICENSE)

---

<div align="center">

Built by [**Nikhil Chandwani**](https://github.com/iamnikhil-adev)

[LinkedIn](https://www.linkedin.com/in/nikhil-chandwani/) · [Instagram](https://www.instagram.com/i.am.nikhil._/) · [Email](mailto:chandwani.n.m@gmail.com) · [GitHub](https://github.com/iamnikhil-adev)

</div>
