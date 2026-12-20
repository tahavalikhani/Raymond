# Raymond (رایموند) — website

Showcase site for Raymond, a business that imports and sells foreign cars through Iran's free zones
(خودروهای منطقه آزاد). Brand work lives in `brand/` (see `brand/README.md`).

## Working with the owner
- **Show options before building.** For every new section or visual decision, make 2–3 small mockups
  (screenshots, desktop + phone), let the owner choose, then build the chosen one. Don't finish a whole
  page on your own.
- Section content (cars, process steps, contact details) is sample text until the owner sends the real info.

## Stack
- Astro 7 (static HTML, very little JS) + Tailwind CSS v4 (`@tailwindcss/vite`) + TypeScript (strict).
- Node ≥ 22.12.
- `npm run dev` → local dev server · `npm run build` → `dist/` · `npm run check` → type check
- `npm run build:preview` → `preview/` with relative paths (used for the claude.ai artifact preview).
  It sets `PUBLIC_PREVIEW=1`, which adds preview-only pages (`/hero/a|c|d/`, the hero options that were not chosen; the chosen hero ب is on the home page) and the options switcher.
  Built scripts go in `assets/` because the artifact host reserves names starting with `_`.
- `npm run build:live` → `live/`, the same relative-path site without preview extras and with `noindex`.
  `.github/workflows/deploy.yml` publishes it to GitHub Pages (https://tahavalikhani.github.io/raymond/) on every push to main.

## Design rules
- Persian first: `<html lang="fa" dir="rtl">`. Use logical CSS (`margin-inline-start`, `start/end`), not left/right,
  except where motion or geometry is physical.
- Fonts are self-hosted in `public/fonts/` (no Google Fonts or CDNs — they can be unreliable in Iran).
  Peyda (Persian) and Jost (Latin). Peyda is a commercial Fontiran font: a licence is needed for the live site.
  Latin words go in `<span lang="en" dir="ltr">`.
- Colours (tokens in `src/styles/global.css`): ink `#0A0A0B`, carbon `#121315`, paper `#F4F3F0`,
  race red `#D7192B`. Red is the one accent; no orange (a competitor's colour) and no blue.
- Logo: the "Racing Line" R (`src/components/Logo.astro`, geometry in `src/lib/mark.ts`) and the kashida
  wordmark رایمــــوند. Don't redraw them; use the brand files.
- Motion lives in `src/scripts/motion.ts`: Lenis smooth scrolling (desktop only), `data-reveal` / `data-stagger`
  scroll reveals, `--hero-p` scroll progress on the hero, and cross-page view transitions (CSS in `global.css`).
- Mobile first. Test at 360×640, 390×844, 768×1024, 1440×900. Tap targets ≥ 44px. Respect
  `prefers-reduced-motion` (every animation needs a static fallback).
- Design guidance: `.claude/skills/frontend-design/SKILL.md` (Anthropic, Apache-2.0).
