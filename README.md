# 🏊🚴🏃 TriViral — Triathlon Viral Caption Engine

A web app that generates viral, research-backed captions for triathlon social media posts.
Hybrid engine: a curated **mega library** of caption templates grounded in real sports science
+ an optional **✨ AI Remix** button to rewrite any caption.

## Features

- **⚡ Generator** — pick platform (Instagram, TikTok, X, Facebook, LinkedIn, YouTube),
  media type (photo, carousel, reel, story, text), discipline (swim/bike/run/brick/race/recovery),
  content pillar, vibe, CTA, and tone → get 5 ranked, ready-to-post captions with
  platform-correct hashtags, CTA lines, and char-count warnings (e.g. X's 280 limit).
- **📚 Mega Library** — searchable knowledge base of triathlon research with key facts
  and sources:
  - **Training science:** 80/20 polarized (Seiler), Norwegian method (Olav Aleksander Bu),
    MAF/low-HR (Maffetone), periodization (linear/block/reverse), sweet spot & HIIT, bricks, swim CSS
  - **Tech & gear:** power/FTP/watts-per-kg, aero/CdA/TT position, carbon shoes (4% study),
    wetsuits & swimskins, smart trainers, HRV/wearables
  - **Conditions:** heat acclimation, wind & drafting rules, altitude, open water vs pool, terrain pacing
  - **Nutrition & recovery:** 90–120g/hr carb fueling, sodium/hydration, sleep science
  - **Racing:** pacing strategy, transitions, classic race-day mistakes
  - **Data & metrics:** FTP/threshold pace/CSS testing, TSS/CTL/ATL/TSB form management
  - **Pro spotlight:** Blummenfelt, Iden, Brownlees, Mark Allen & Dave Scott (Iron War),
    Chrissie Wellington, Frodeno, Ryf, Duffy, and the great coaches (Bu, Sutton, Maffetone, Friel, Dixon)
- **✨ AI Remix (optional)** — set `VITE_ANTHROPIC_API_KEY` in `.env` (see `.env.example`)
  to rewrite any generated caption in your chosen tone while keeping facts intact.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:5173
```

> Requires Node.js. On this machine Node lives at `C:\Program Files\nodejs` —
> if `npm` isn't recognized, run: `$env:PATH += ";C:\Program Files\nodejs"` first (PowerShell).

## Build & deploy

```bash
npm run build   # outputs static site to dist/
```

Deploy `dist/` to Vercel, Netlify, Cloudflare Pages or any static host.

## Extending the library

Add a new entry to any file in `src/data/library/` (or create a new file and register it
in `src/data/options.ts`). Each entry = research summary + key facts + source + caption
templates tagged by platform/media/discipline/vibe/CTA. Templates support a `{context}`
placeholder that gets filled by the user's stat/story input.

## Disclaimer

Captions are grounded in published research and coaching practice, but always verify
stats before publishing. Not medical advice.
