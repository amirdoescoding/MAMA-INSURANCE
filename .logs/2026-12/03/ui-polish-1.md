# UI polish round 1 (2026-12-03, branch `feat/ui-polish-1`)

## What was done
1. **Header logo** blurry on retina: `<Image>` now ships 1x/2x/3x and loads eagerly (`Base.astro`).
2. **Critique** (impeccable, two isolated reviewers: design review + detector/browser). Score 22/36 (H10 n/a).
   Detector: 0 code findings, 2 lone last words in the browser. Snapshot: `.impeccable/critique/2026-12-02T23-42-16Z__site-src-views-guideview-astro.md`.
3. **Small fixes** (no mockup needed): bleach + vinegar warning moved from Mia's tip to "Attenzione" (muffa, IT + EN);
   card/search titles keep the colon; `GuideCard` `sizes` fixed (related cards were upscaled 1.7x); IT/EN switch 44 px;
   reduced motion also kills animations and smooth scroll; `text-wrap: pretty` on `p, li`.
4. **Mockups** (rendered on the real site with injected CSS/JS, `assets/mamawiki/mockups/polish-1/`), review page
   https://claude.ai/artifact/J4SpTN1cpWNhZy9fS59Vw1. User approved all three.
5. **Built:**
   - Search: any word matches on its first 4 letters, ranked by hits ("tubo rotto": 0 → 3 guides); empty state with
     4 popular guides + 4 categories; 64 px bar tappable, 48 px field, clear button; arrows/Enter/Esc, combobox +
     listbox + `aria-live`; `@starting-style` pop from the top edge; `search` logged after a 1.2 s pause too.
   - Home: 6 chips by D2 volume (`popularGuides` in `ui.ts`), categories before Mia on phones, photo tiles.
   - Guide desktop (≥1024): drawing 40 / text 60, 62ch cap.

## Checks
- `astro check` 0/0/0, lint clean, build 62 pages.
- Browser: 360, 390, 768, 1024, 1440, no horizontal overflow; iPhone 13 touch emulation (tap bar focuses field, tap
  result navigates); keyboard path verified. Placeholder fits at 360 in IT and EN after the field went to 16 px.
- Screens: `.logs/2026-12/03/screens/` (logo-blur, safety-warning, card-title, placeholder, home-{before,after}-<w>,
  guide-steps-after-<w>, search-after-empty-390).
- Slow 3G: measured by the critique run only (FCP 4.3 s on the guide with warm font cache). Not re-measured after.

## Left for later
- Google Fonts CSS is render-blocking, Playpen is 62 KB for a few words: self-host or subset.
- After "Sì": no thank-you before the pitch, "Iscrivimi" orange outline competes with the CTA (P2, mockup needed).
- 768 px Mia stage looks thin (pre-existing). Mia cutout halo.
- `ui.popular` in `ui.ts` is unused (pre-existing dead code).

## Self-rating
8/10. All three approved items shipped and checked at 5 widths. Minus: 3G not re-measured after the change, and the
after-"Sì" moment (a P2) is still open.
