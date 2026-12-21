# ✨ RankBoost — AI SEO & Rank Tracking SaaS (Frontend)

<div align="center">
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest" />
</div>

<br/>

<div align="center">
  <a href="https://seo-rank-tracer-client.vercel.app" target="_blank"><strong>🌐 Live Frontend App</strong></a>
  <span> &nbsp;|&nbsp; </span>
  <a href="https://seo-rank-tracer-client.vercel.app/share/67db409cbd4b25ad1da6b71c1cef49f1" target="_blank"><strong>🔗 Live Public SEO Report</strong></a>
  <span> &nbsp;|&nbsp; </span>
  <a href="https://github.com/redasalem/seo-rank-server" target="_blank"><strong>⚙️ Backend Repository</strong></a>
</div>

<br/>

<div align="center">
  <img src="./public/images/hero-cosmic.jpg" alt="RankBoost Cosmic Glassmorphism Visual" width="100%" />
</div>

<br/>

> **RankBoost** is a bilingual (**English & Arabic RTL**) AI-powered SEO audit and Google rank tracking SaaS featuring a bespoke **Cosmic Plum & Sunset Gold Glassmorphism** design system, real-time Gemini AI streaming, concurrent competitor battles, and zero-friction 1-click live demo access.

---

## 🚀 Key Features

- **✨ 1-Click Live Demo Workspace:** Instant recruiter-friendly sandbox login right from the hero and login screens (`POST /api/auth/demo`), pre-seeded with 14-day keyword rank histories, Lighthouse audits, competitors, and notifications.
- **⚔️ Head-to-Head Competitor Battle (`/compare`):** Audit two websites concurrently with side-by-side Recharts category bar charts, metric-by-metric winner badges, and a Gemini AI outrank action plan.
- **🤖 Streaming AI SEO Consultant (SSE):** Live Server-Sent Events token streaming inside every SEO report with quick-fix prompt chips and 1-click copyable HTML meta & JSON-LD schema code blocks.
- **🔗 Public Shareable Reports & Live SERP/OG Simulator:** Generate revocable read-only executive client links (`/share/:token`) and preview/edit Google Desktop, Mobile, and OpenGraph social cards in real time with optimal character-length meters.
- **📊 Rank Tracker & Bulk CSV Import/Export:** Interactive Recharts rank trend charts, cross-keyword competitor overlap insights, and bulk `.csv` upload/paste import with live preview validation.
- **⌘K Command Palette & Bilingual RTL UI:** Global `Ctrl+K` / `⌘K` Spotlight command palette, full English & Arabic (`dir="rtl"`) localization with automatic regional locale normalization (`ar-*` → `ar`), Dark & Light modes, and installable PWA support.

---

## 🎨 Design System & Architecture

- **Visual Theme:** Deep Cosmic Plum (`#0d0a1a`), Luminous Lavender (`#b794f4`), and Warm Sunset Gold (`#f5b971`) smoked-glass surfaces with cohesive Light Mode tokens.
- **Zero-CORS Production Proxy:** `vercel.json` proxies `/api/*` directly to the Express backend (`https://seo-rank-tracer-server.vercel.app/api/*`) for seamless first-party HttpOnly cookie refresh sessions.
- **Performance:** Route-level `React.lazy()` code splitting, manual Vite vendor chunking (`vendor-react`, `vendor-router`, `vendor-motion`, `vendor-i18n`, `vendor-icons`), and Workbox PWA caching.

---

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Core** | React 19, TypeScript, Vite 8 |
| **Styling & Motion** | Tailwind CSS v4, Framer Motion, Lucide React, Simple Icons |
| **Data & Charts** | Axios (auto-refresh JWT interceptor), Recharts, SSE Fetch Streams |
| **Forms & Validation** | React Hook Form, Zod |
| **i18n & UX** | i18next, react-i18next (EN/AR RTL), React Hot Toast, React Markdown, React Joyride |
| **Quality & CI** | ESLint 10, Vitest 4, React Testing Library, GitHub Actions CI |

---

## 🏃‍♂️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v20+
- [pnpm](https://pnpm.io/) v9+ (or npm)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/redasalem/seo-rank-tracer-client.git
   cd seo-rank-tracer-client
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Configure environment variables (`.env`):
   ```env
   VITE_BACKEND_URL="http://localhost:5000"
   ```

4. Start the development server:
   ```bash
   pnpm dev
   ```
   The app will run at `http://localhost:5173`.

---

## 🧪 Scripts & Verification

```bash
pnpm lint     # Run ESLint across the codebase
pnpm tsc -b   # Strict TypeScript type-checking
pnpm test     # Run Vitest + Testing Library unit tests
pnpm build    # Build production bundle & PWA service worker
```

---

## 🚀 Deployment (Vercel)

1. Connect `redasalem/seo-rank-tracer-client` to Vercel with the **Vite** framework preset.
2. Add `VITE_BACKEND_URL` (pointing to your backend) and optional `VITE_GA_MEASUREMENT_ID`.
3. Every push to `main` runs **Frontend CI Pipeline** (`lint` → `tsc` → `build`) and deploys automatically to Vercel.
