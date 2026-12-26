# Sewy — Official Website

> **Status: Beta (`v0.2.0-beta.1` / Gate 0A)** — Static official site for **Sewy**, a Discord bot for music playback, Whisper voice commands, transcription, and real-time translation. Inspired by Lia.

This repository hosts the frontend website only (no backend API, no OAuth2 login, no trackers, no bot secrets). Bot source code lives in [AssuredPigeon/musicbot](https://github.com/AssuredPigeon/musicbot).

---

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (static generation, prepared for future React islands when a dashboard is added)
- **Language:** TypeScript (`strict` + `noUncheckedIndexedAccess`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-astro`
- **Media:** Astro `<Image>` / `<Picture>` (AVIF/WebP) + silent looping H.264 MP4 & VP9 WebM optimized from the native `680×240` banner GIF
- **Tooling:** ESLint, Prettier (`prettier-plugin-astro`), `@astrojs/check`, custom link/redirect verification script
- **Hosting target:** Vercel (with GitHub Actions CI)

---

## Routes

| Spanish (default) | English | Notes |
|---|---|---|
| `/` | `/en/` | Hero, simulated interactive DJ deck, honest Beta/DAVE feature statuses, About Sewy (Lia), quick start, FAQ |
| `/commands` | `/en/commands` | Searchable, filterable catalog of **49 verified public slash commands** + spoken voice phrases |
| `/changelog` | `/en/changelog` | Public Gate 0A release notes (`0.2.0-beta.1`) |
| `/dashboard` | `/en/dashboard` | Coming soon placeholder (no login or backend yet) |
| `/invite` | `/en/invite` | HTTP `307` redirect on Vercel (+ static meta-refresh fallback) to Discord OAuth2 (`permissions=3230720`, no Administrator) |
| `/discord` | `/en/discord` | HTTP `307` redirect on Vercel (+ static meta-refresh fallback) to the official Sewy Community Discord server |
| `/privacy` | `/en/privacy` | **Hidden in production builds**; available locally via `npm run dev:drafts` (`noindex, nofollow`, excluded from sitemap) |
| `/terms` | `/en/terms` | **Hidden in production builds**; available locally via `npm run dev:drafts` (`noindex, nofollow`, excluded from sitemap) |
| `/404` | — | Custom twilight error page |

---

## Local Development

```bash
# Install dependencies (reproducible lockfile)
npm ci

# Start local dev server (production parity: legal drafts hidden)
npm run dev

# Start local dev server WITH draft Privacy & Terms pages enabled for review
npm run dev:drafts

# Build WITH legal drafts (local verification only)
npm run build:drafts

# Quality checks (matching CI)
npm run lint
npm run typecheck
npm run build
npm run check:links

# Preview production build
npm run preview
```

---

## Visual Assets & Accessibility

- Only authorized illustrations are included (`sewy-avatar.png` and `sewy-banner.png` in `src/assets/`, plus `sewy-crepusculo.{gif,mp4,webm}` and `sewy-banner-poster.webp` in `public/media/`).
- No real photographs are stored or published.
- Animated twilight video is silent, constrained to its native `680×240` aspect ratio, lazily loaded via `IntersectionObserver`, and automatically replaced with static high-resolution artwork when `prefers-reduced-motion: reduce` is active (with zero video download).
- Keyboard focus outlines, skip-to-content link, `aria-live` copy feedback, and accessible mobile menu controls are enabled across all pages.

---

## Vercel Deployment & GitHub Pages Preservation

### Recommended Vercel Project Settings

- **Project Name:** `sewy` *(fallbacks: `sewybot`, `sewy-discord`, `sewy-music`)*
- **Framework Preset:** `Astro`
- **Root Directory:** `./`
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** None required *(by default, `canonical`, `og:url`, `hreflang`, `sitemap-index.xml`, and `robots.txt` resolve automatically from `SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_URL` → `https://sewybot.vercel.app`)*
- **Draft Legal Pages:** Leave `SHOW_LEGAL_DRAFTS` unset (or `false`) in Vercel so `/privacy` and `/terms` are **not generated** and **not linked from the footer** until approved.
- **Production Branch:** `main`

`vercel.json` defines temporary HTTP `307` redirects for `/invite`, `/en/invite`, `/discord`, and `/en/discord`, matching `DISCORD_INVITE_URL` and `DISCORD_COMMUNITY_URL` in `src/config/site.ts`, verified automatically by `npm run check:links`.

### Preserving the Legacy GitHub Pages Invite Redirect

Before merging `feat/official-website` into `main`:
1. Create a preservation branch `gh-pages-invite` from the legacy commit `98e7623` (original `index.html` invite redirect).
2. In GitHub **Settings → Pages → Build and deployment → Source**, choose **Deploy from a branch** and select `gh-pages-invite` / `/ (root)`.
3. Verify the legacy GitHub Pages URL still redirects to Discord before merging the new website into `main`.

---

## Known Limitations (Beta)

- Live Discord **DAVE (E2EE)** voice validation is currently in progress in `musicbot`; voice and playback features are explicitly marked accordingly across the site and `/commands`.
- Privacy Policy and Terms of Service pages are unpublished drafts awaiting final owner contact details, retention policies, and jurisdiction confirmation.
- The homepage player deck is a **simulated visual demo** with zero audio files, zero external APIs, and zero bot connection.
