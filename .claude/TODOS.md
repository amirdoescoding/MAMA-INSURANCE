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
- [ ] **Freemium line:** what policyholders unlock (e.g. "Chiedi a Mama" chat with an expert, saved guides + seasonal reminders). The case asks for it explicitly
- [ ] Domain name + hosting (own domain, free plan)
- [ ] Illustration pipeline for step pictures (AI-generated in brand palette vs photos)

## MamaWiki platform (Exhibit 5)
- [x] Logo: variant D (tilted label) final in `assets/mamawiki/`, favicon = Mama m
- [ ] Ask Mama for a vector logo (source PNG is 500 px, soft when large)
- [x] Sitemap / IA + AI-visibility spec (`docs/mamawiki/sitemap.md`)
- [ ] Mockups via canvas-design: home, category, guide page (mobile first), get approval
- [x] Scaffold Astro in `site/` + `@astrojs/sitemap`, Vercel project `mamawiki` (root `site`, GitHub connected)
- [ ] Token file (semantic tokens) + Stylelint (no raw colours/durations, no ease-in) + ESLint + `astro check` strict
- [ ] GitHub Action: check, lint, build on every PR (fails on token/prop misuse)
- [ ] `site/COMPONENTS.md`: when to use each component
- [ ] Guide content collection with a typed schema
- [ ] `robots.txt` (allow AI crawlers), `llms.txt`, JSON-LD per page type
- [ ] Write the first ~20 launch guides (Italian, stop-slop pass, disclaimer, "Quando chiamare un professionista" box)
- [ ] "Hai risolto?" block (activation event) → CTA block after it, UTM `utm_medium=mamawiki`
- [ ] Separate marketing consent block (GDPR text, opt-in unticked)
- [ ] Umami: create the site on cloud.umami.is, set `PUBLIC_UMAMI_ID` in Vercel, build the funnel report (events wired in `site/src/lib/track.ts`)
- [ ] Cookie banner / privacy page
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
- [ ] Strategy memo (4 pages)
- [ ] Marketing plan
- [ ] 10-min pitch with live demo
