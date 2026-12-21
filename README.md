# ✨ RankBoost - Frontend

The sleek, modern user interface for the RankBoost application. Built with React, Vite, and Tailwind CSS to provide a fast and responsive user experience for tracking search engine rankings and analyzing SEO metrics.

<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
</div>

<div align="center">
  <br/>
  <a href="https://seo-rank-tracer-client.vercel.app" target="_blank"><strong>🌐 Live Frontend Demo</strong></a>
</div>

## 🚀 Features

- **✨ 1-Click Live Demo Workspace:** Instant recruiter-friendly sandbox login directly from the landing page with pre-seeded rank history, Lighthouse audits, and competitor data.
- **⚔️ Head-to-Head Competitor Battle (`/compare`):** Audit two websites concurrently with side-by-side category bar charts, metric winner badges, and an AI outrank action plan.
- **🤖 Streaming AI SEO Consultant (SSE):** Real-time token streaming from Google Gemini with quick-fix prompt chips and 1-click copyable HTML/JSON-LD code blocks.
- **🔗 Public Shareable Reports & Live SERP/OG Simulator:** Generate revocable read-only client links (`/share/:token`) and preview/edit Google Desktop, Mobile, and OpenGraph social cards in real time.
- **📊 Dashboard & Bulk CSV Rank Tracker:** Recharts rank history visualizations, bulk CSV keyword import/export, and cross-keyword competitor overlap insights.
- **⌘K Command Palette & Bilingual RTL UI:** Global `Ctrl+K` / `⌘K` Spotlight navigation, full English & Arabic (RTL) localization, and Dark/Light themes.

## 🛠 Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4.0
- **Routing:** React Router v7
- **State Management / Data Fetching:** Axios
- **UI Components & Icons:** Lucide React & Simple Icons
- **Notifications:** React Hot Toast

## 🏃‍♂️ Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/redasalem/seo-rank-tracer-client.git
   cd seo-rank-tracer-client
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root directory and add the backend API URL:
   ```env
   VITE_BACKEND_URL=http://localhost:5000
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   The app will be running at `http://localhost:5173`.

## 📦 Build for Production

To create an optimized production build:
```bash
npm run build
```

## 🚀 Deployment (Vercel)

This project is optimized for deployment on Vercel:
1. Connect your GitHub repository to Vercel.
2. Select the framework preset as **Vite**.
3. Add the `VITE_BACKEND_URL` environment variable pointing to your deployed backend.
4. Click **Deploy**.
