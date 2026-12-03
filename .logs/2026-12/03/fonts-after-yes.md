# Fonts on slow 3G + after-"Sì" moment (2026-12-03, `feat/fonts-after-yes`)

## Done
- **Fonts self-hosted** with Astro's Fonts API (`site/astro.config.mjs`, `<Font>` in `Base.astro`, tokens point at
  `--font-dm-sans` / `--font-playpen`). No Google origin left in `dist/`. DM Sans keeps its `opsz` axis (without it the
  54 px H1 rendered wider: caught at 1440, fixed, screenshot now byte-identical to before). Playpen cut to ASCII +
  Italian accents (80 → 70 KB). No preload: on 50 KB/s it delayed the blocking CSS (cold FCP 4.95 → 5.10 s).
- **Page CSS inlined** (`build.inlineStylesheets: 'always'`): one round trip less before first paint.
  HTML grows ~13 KB raw per page (guide 22 → 35 KB, before gzip); CSS is no longer cached across pages.
- **After "Sì"** (mockup approved, claude.ai artifact 95464A777BFzu4Nfrsc3zg, source
  `assets/mamawiki/mockups/after-yes/`): Mia thank-you bubble before the offer (IT + EN, also on alluvione where
  there is no CTA), "✓" on the pressed answer (hidden from screen readers, `aria-pressed` carries it), "Iscrivimi"
  in ink outline. Tracking unchanged.

## Measured (local static server, gstack browse, CDP 2 s latency, 50 KB/s, cold cache)
| Page | Before | After |
|---|---|---|
| Home `/` | ~4.6 s (warm) | 2.35 s |
| Guide muffa | 4.95 s | 2.46 to 2.51 s |
| `/en/` | 4.56 s | 2.35 s |
Local server, not Vercel's CDN: re-check on the PR preview.

## Checks
- `astro check` 0/0/0, lint clean, build 62 pages.
- 360, 768, 1024, 1440 (viewport) + 390 iPhone 13 touch: no horizontal overflow, Sì and No branches switch,
  CTA + consent show on Sì, alluvione has no CTA/consent. EN copy checked. No console errors.
- Screens: `.logs/2026-12/03/screens/fonts-{before,after}-{390,1440}.png`, `after-yes-{360,390,768,1024,1440,en-390}.png`,
  mockup before/after in `assets/mamawiki/mockups/after-yes/`.

## Left for later
- Re-measure 3G on the Vercel preview.
- 768 px Mia stage, Mia cutout halo. Primary-source checks (`guides-batch-2.md`).

## Self-rating
8/10. Big, measured 3G win and the approved after-"Sì" build. Minus: numbers are from a local server, and
the canvas-design skill was replaced by the round-1 pattern (mock injected into the real site), as before.
