# Pebble Platform

Commerce marketing platform UI prototype. Built with React + Vite + Recharts.

Four interactive views:
- **Overview** — Hero metrics, revenue/spend trends, channel mix, active campaigns, Commerce Graph snapshot
- **Campaigns** — Filterable campaign table with status tabs, revenue by channel, ROAS trend
- **Audiences** — Commerce Graph explorer with segment detail, propensity scores, category affinity
- **Incrementality** — Holdout test results with statistical confidence, cumulative lift charts

## Quick Start

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

```bash
npm run build
```

Then push the `dist/` folder to your `gh-pages` branch, or use any static host (Vercel, Netlify, Cloudflare Pages).

### One-liner with gh-pages

```bash
npm install -D gh-pages
npx gh-pages -d dist
```

## Deploy to Vercel

Connect the repo to [vercel.com](https://vercel.com). It auto-detects Vite. Zero config.

## Deploy to Netlify

Connect the repo. Set build command to `npm run build` and publish directory to `dist`.

---

*Results marketers love, and CFOs trust.*
