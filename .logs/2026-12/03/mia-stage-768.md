# Mia stage at 768 px + cutout halo (2026-12-03, branch feat/mia-stage-768)

- **Halo:** the old cutout had a 4 to 5 px grey and white outline baked into the opaque pixels, so 1 to 2 px
  erosion did nothing. Re-cut with a one-off sharp script (not in the repo): alpha shrunk 6 px, softened 1 px,
  specks by the right shoulder dropped, bottom 3 faded rows replaced by the last solid row. Same 640 × 699 file;
  served WebPs 14 and 30 KB, so no 3G cost.
- **Mockup:** `assets/mamawiki/mockups/mia-768/` (artifact LXXfABUvJHcr1j1p2qyENC), today vs A (two columns from
  768) vs B (Mia card at the end). User picked **A**.
- **Build:** `HomeView.astro` styles only. From 768: 300 px Mia column left, intro + search right, categories 2
  columns below; 1024+ unchanged (460 px column, 4 columns). `sizes` updated.
- **Bug found in the pass:** the global `img { max-width: 100% }` squashed Mia 12% at 768 (300 × 370 instead of
  339 × 370; the mockup had it too). `max-width: none` on `.mia-img`; aspect now matches natural at all 5 widths.
- Gates: astro check 0 errors, lint clean, build 62 pages.
- Browser: 360, 390, 768, 1024, 1440, EN at 768, no horizontal overflow at any width. iPhone 13 touch: tapping the
  search focuses it. iPad Mini touch (768 @2x): two-column layout, no overflow. Slow 3G not re-throttled (browse has
  no throttle); only change in weight is the image, checked by size.
- Screens: `screens/mia-768-{before,after}-<w>.png`, `mia-768-after-{en-768,ipad-touch}.png`,
  `mia-halo-before-after.png` (3× zoom, left before, right after), `mia-squash-{before,after}-768.png`,
  `mia-bottom-after-1024.png`.

Fixes sent to the user: halo gone, tablet layout A, squash fixed, bottom fade fixed.

Still open: Vercel preview 3G re-measure (also from the fonts PR); vector logo from Mama.

Self-rating: 8/10. Mockup-first and the 5-width pass done; caught the squash and bottom fade before shipping.
Lost a point because the mockup itself carried the squash and slow 3G was checked by weight, not throttled.
