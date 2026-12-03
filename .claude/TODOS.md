# Backlog

Chosen tool: **MamaWiki** (2026-12-02). One PR per session. Mockup with canvas-design before any UI.

## Analysis
- [ ] Clean D1 (duplicates), text-analyse the two open answers, pick audience + life moment
- [ ] D2: split brand vs generic keywords, task demand vs insurance demand, seasonality
- [ ] D3: normalise monthly vs per-user rates, build funnel by model and channel
- [ ] Competition: free home tools in Italy and how they monetise (incl. Italian how-to sites, wikiHow IT, YouTube DIY)
- [ ] **Add MamaWiki to the scoring table** in `docs/memos/tool-brainstorm-2026-12-01.md` (same criteria as the 13 ideas), argue why it beats them
- [ ] ≥8 tool ideas scored in one table (memo version)

## Open decisions
- [ ] **Freemium line (top priority, see brief §8 to 9: model A ≈220 vs model B ≈600 policies at M6):** what policyholders unlock (e.g. "Chiedi a Mama" chat with an expert, saved guides + seasonal reminders). The case asks for it explicitly
- [ ] Domain name + hosting (own domain, free plan)
- [ ] Illustration pipeline for step pictures (AI-generated in brand palette vs photos)

## MamaWiki platform (Exhibit 5)
- [x] Logo: variant D (tilted label) final in `assets/mamawiki/`, favicon = Mama m
- [x] **Header logo looks blurry** (fixed 2026-12-03, densities 1x/2x/3x) (user, 2026-12-02). Cause: `Base.astro` renders the PNG at 44 px high at 1x only,
  so retina screens upscale it. Fix: add `densities={[1, 2, 3]}` to the `<Image>` (source is 500 px wide, enough
  for 3x), then check at 390 and 1440 px. Long term: ask Mama for a vector logo
- [ ] Ask Mama for a vector logo (source PNG is 500 px, soft when large)
- [x] Sitemap / IA + AI-visibility spec (`docs/mamawiki/sitemap.md`)
- [x] Mockups via canvas-design: home, category, guide page (mobile first), get approval
- [x] Scaffold Astro in `site/` + `@astrojs/sitemap`, Vercel project `mamawiki` (root `site`, GitHub connected)
- [x] Token file (semantic tokens) + Stylelint (no raw colours/durations, no ease-in) + ESLint + `astro check` strict
- [x] GitHub Action: check, lint, build on every PR (fails on token/prop misuse)
- [x] `site/COMPONENTS.md`: when to use each component
- [x] Guide content collection with a typed schema
- [x] `robots.txt` (allow AI crawlers), `llms.txt`, JSON-LD per page type, canonical (2026-12-03). Validate one guide
  on validator.schema.org by hand
- [x] Guide 1 live in IT + EN: "Come togliere la muffa dal bagno" (hero photo + 4 step drawings)
- [x] 15 more guides IT + EN (batches A water, B moving/renting, C boiler/security/gas), 2026-12-02
- [x] **Last 4 guides:** salvavita, spese condominiali, pulire grondaie, alluvione (no CTA), 2026-12-03
- [x] Hero photos for all 16 guides (2026-12-02)
- [ ] **Hero credits:** `heroCredit` is "TODO source and licence" on every guide. Several photos are under 800 px wide
  (lavandino 470, lavatrice 600, trasloco 640): swap for bigger ones if they look soft on desktop
- [x] **Research PR:** review fixes applied to all 16 guides 2026-12-03 (unverified items softened). Was: research-analyst (legal/admin), data-researcher (technical/regulatory),
  scientific-literature-researcher (mould, chemicals, gas, leaks) fact-check every guide claim. Reports go in
  `docs/mamawiki/research/`, then one PR applies the fixes
- [x] Autolettura gas: general bridge added (Casa plan from €9.90/month), 2026-12-02
- [x] **Primary-source checks** (2026-12-03): table in `docs/mamawiki/research/primary-source-checks-2026-12-03.md`
- [ ] Recheck after 1 Jan 2027: art. 9 L. 392/1978 (condo split); read D.Lgs. 192/2005 Allegato A (boiler responsabile)
- [x] Hero photos for the 4 new guides (2026-12-03, credits TODO)
- [ ] Step drawings are simple placeholders: review/upgrade (Remotion pipeline)
- [ ] Hero photo credit: source and licence for `muffa-bagno-hero.png` (`heroCredit` says TODO)
- [x] "Hai risolto?" block (activation event) → CTA block after it, UTM `utm_medium=mamawiki`
- [x] Separate marketing consent block (GDPR text, opt-in unticked)
- [x] Umami: create the site on cloud.umami.is, set `PUBLIC_UMAMI_ID` in Vercel, build the funnel report (events wired in `site/src/lib/track.ts`)
- [x] Privacy page (no cookie banner needed: Umami is cookieless)
- [x] **UI polish round 1** (2026-12-03): critique 22/36, search, home chips + photo tiles, desktop guide steps,
  small fixes. Log `.logs/2026-12/03/ui-polish-1.md`
- [x] **After "Sì" moment** (2026-12-03, mockup approved): Mia thank-you line before the pitch, "Iscrivimi" in ink outline, tick on
  the chosen answer
- [x] **Fonts on slow 3G** (2026-12-03): self-hosted, Playpen subset, page CSS inlined. Re-measure on the Vercel preview
- [x] 768 px Mia stage (two columns from 768, mockup option A) and Mia cutout halo (re-cut), 2026-12-03
- [ ] **UI/UX polish pass, rest** (mockup first): step drawing quality (Remotion pipeline); sticky "Cosa ti serve"
  only once guides reach 6+ steps; re-run `impeccable` critique to compare with 22/36
- [ ] Browser test protocol (5 widths, touch, 3G, before/after screenshots) on every UI PR
- [ ] Production deploy for the demo, works on phone, core task < 3 min
- [ ] Remove the `noindex` placeholder and set the final `site` URL when the domain is decided
- [ ] Tested by ≥5 people outside the squad
- [ ] 1-page build log

## Video (owner: user)
- [ ] Short-form format: 1 home problem solved in < 45 s, ends on the MamaWiki guide (not on insurance)
- [ ] Production pipeline (remotion / hyperframes) + posting cadence
- [ ] Demo video of the tool for the pitch

## Marketing plan
- [ ] Monthly cost table ≤ €120k (VAT stated), most spend on short-form content + creators
- [ ] Funnel M6/M12: SEO ramps slowly on a new domain, so M1 to M6 users come mostly from video. Say it
- [ ] 3 KPIs + triggers, 2 month-1 experiments
- [ ] Budget months 7 to 12 (hosting, content, any media kept)

## Risks to cover in the memo
- [ ] AI answers replace search: GEO (citable pages, llms.txt), measure AI referrals
- [ ] Regulation: IVASS rules on insurance advertising, GDPR consent, DIY liability (disclaimers, pro box)
- [ ] Brand: CTA too early feels like a trap. Keep it after "Hai risolto?"

## Deliverables
- [x] MamaWiki brief, internal reference (`docs/memos/mamawiki-brief.md` + `.pdf`), 2026-12-03
- [ ] Strategy memo (4 pages)
- [ ] Marketing plan
- [ ] 10-min pitch with live demo
