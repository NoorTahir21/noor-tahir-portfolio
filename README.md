# Noor Tahir — Portfolio Website

Custom-coded static recreation of [noor-tahir.framer.website](https://noor-tahir.framer.website/) built with **HTML5**, **Tailwind CSS v4**, **Vanilla JavaScript**, and **GSAP + ScrollTrigger**, configured for static deployment on **Vercel**.

---

## Prerequisites

- **Node.js** (v18+ recommended; verified on v25.9.0)
- **npm** (on Windows PowerShell with restricted script policies, use `npm.cmd`)

---

## Setup & Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```
   *(Windows PowerShell: `npm.cmd install`)*

2. **Start the development server & Tailwind CSS watcher:**
   ```bash
   npm run dev
   ```
   This copies GSAP/ScrollTrigger into `dist/vendor/`, watches `src/css/input.css` → `dist/output.css`, and starts the local static server at **`http://localhost:3000`** with clean URL routing (`/`, `/projects`, `/about`, `/contact`, `/projects/<slug>`).

3. **Production build:**
   ```bash
   npm run build
   ```
   Outputs minified CSS to `dist/output.css` and vendor scripts to `dist/vendor/`.

---

## Vercel Deployment

`vercel.json` is preconfigured with:
- `"buildCommand": "npm run build"`
- `"outputDirectory": "."`
- `"cleanUrls": true`
- Rewrites mapping `/projects`, `/about`, `/contact`, and `/projects/:slug` to their corresponding static HTML files in `pages/`.
- Custom `404.html` and `robots.txt` at the project root.

To deploy via Vercel CLI:
```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## Project Documentation

- [PHASE_1_WEBSITE_AUDIT.md](PHASE_1_WEBSITE_AUDIT.md) — Complete visual, structural, motion, and responsive audit
- [ASSET_INVENTORY.md](ASSET_INVENTORY.md) — All collected local assets, dimensions, and sizes
- [ASSET_MAPPING.md](ASSET_MAPPING.md) — Asset-to-section mapping across all routes
- [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) — Phase tracking, architecture, and technical decisions
