# Memory: key facts & decisions

## Case economics (Exhibit 4, disguised, synthetic)
- Avg annual premium €260; Mama keeps 35% ≈ €91/yr; renewal after year one 85%.
- Paid channels today ≈ €70 per policy, paid back in year one. Free tool target: < €110 within 12 months, paid back in year two.
- Budget €120k for months 1 to 6 (everything except squad time). Months 7 to 12 costs count in the 12-month cost per policy.
- Targets M6: 90,000 activated users, 600 policies.

## Market
- Mama policy mix: ~50% comparison sites (Facile.it, Segugio), ~35% Google search, ~10% Meta, ~5% telco partner app.
- ~52% of Italian homes have basic fire cover, ~7% nat-cat cover (ANIA via Facile.it).
- Target: people who never searched / never asked a comparison site (tenants trusting landlord policy, new owners with only bank fire cover, inherited / second homes, older owners).

## Mama (company deck, Nov 2026)
- Tomorrow Labs S.r.l., founded Sep 2025, RUI A000793017. Home policy online spring 2026.
- 1,544 policies, €378k accumulated GWP; 1st conversion on Facile.it and Segugio; capital increase with Exor (Sep 2026).
- From €4.99/month for tenants. Quote is a conversation with Mia (AI assistant); WhatsApp and ChatGPT/Claude (MCP) quotes coming.
- Partners: Fastweb+Vodafone (embedded telco), Mama Club for brokers, API.

## Definitions (case)
- User: opens the tool. Activated: completes core task once. Consent: agrees to hear from Mama. Quote: starts a quote on mamainsurance.it from the tool. Policy: pays.
- Quote link: `https://www.mamainsurance.it/?utm_source=mama_tools&utm_medium=<tool>&utm_campaign=albert_bdd`.

## Decisions
- 2026-11-24: graphify built locally per teammate; gstack used via CLAUDE.md section only (no team mode).
- 2026-12-01: brainstorm (office hours) scored 13 ideas in `docs/memos/tool-brainstorm-2026-12-01.md`; finalists Dottor Muffa, Scuola di Casa, Importa + Radiografia. Squad picks the lead by 4 Dec. Mama already plans a quote MCP (deck slide 9): ours can only complement it.
- 2026-12-02: **MamaWiki chosen** (supersedes the 12-01 finalists). It's a wikiHow-style site of Italian home how-to
  guides, fed by short-form video, Google and AI chats. Evidence: task searches 9.23M/yr vs 0.72M for insurance, at 1/5
  of the CPC (D2). Activation = last step + "Hai risolto?" tap. CTA only after that. Home only: Mama sells home cover
  only, and nat-cat and accident cover are "in development" (deck slide 12). Logo = lockup (brand kit forbids
  redrawing). Final logo: variant D, a tilted "wiki" label in Playpen Sans 800. Favicon: the Mama m. Stack: Astro + Umami (was PostHog; switched 2026-12-02, no card needed). Workflow: one PR per session, canvas-design mockup before any UI. The user
  owns the platform and the video.
- 2026-12-02 (mockups): picks from the canvas (claude.ai artifact 7hCC8oZmxtM53B5TWnypwP, source in
  `assets/mamawiki/mockups/canvas/`): Home A on phone + B layout on desktop (Mia cutout on full-orange m, she looks
  up at the search), Categoria B (big photos), Guida A, Fine A (orange CTA block), No B (multi-select feedback, each
  tap saved as a tracking event, "Altro" has a text box + Invia). Italian main, English second (`/en/`).
  Step visuals: 2D drawings in brand palette (Remotion later), hero photos from Pexels/Unsplash picked by hand.

- 2026-12-03: all 20 launch guides live (IT + EN). Bridges: salvavita = Assistenza casa elettricista + fenomeno
  elettrico (not incendio); grondaie = eventi atmosferici, no payout promise for poor upkeep; spese condominiali =
  general Casa bridge; alluvione = no CTA, no consent. Bridges never say cover starts on move-in day: it starts when
  the policy is issued. Review fixes applied; unverified legal points stay as "di solito", no article numbers.
- 2026-12-03: AI visibility shipped (robots.txt, llms.txt, JSON-LD, canonical). `noindex` stays until the domain is
  chosen (user). JSON-LD author = Mama Insurance org, never an invented reviewer. No rich results promised.
- 2026-12-03: UI polish round 1 approved and built (mockups: claude.ai artifact J4SpTN1cpWNhZy9fS59Vw1, source
  `assets/mamawiki/mockups/polish-1/`). Home chips = top 6 guides by D2 volume (`popularGuides` in `ui.ts`). Search
  matches any word by its first 4 letters. Bleach + vinegar warnings go in "Attenzione", never in Mia's tip.
- 2026-12-03: fonts self-hosted via Astro Fonts API (no Google origin), DM Sans keeps `opsz`, no font preload (hurt
  FCP on slow 3G), page CSS inlined. Slow-3G cold FCP ~4.9 → ~2.4 s (local). After-"Sì" approved and built: Mia
  thank-you before the offer, tick on the pressed answer, "Iscrivimi" in ink (artifact 95464A777BFzu4Nfrsc3zg).
- 2026-12-03: primary-source checks done (`docs/mamawiki/research/primary-source-checks-2026-12-03.md`). Alert
  scale = 4 colours. Condo split follows art. 9 L. 392/1978 (services, "salvo patto contrario"). Never claim
  "no legal deadline" for burglary reports. Do not cite Cass. SU 9449/2016. DPR 74/2013 still in force.
- 2026-12-03: home uses the two-column layout (Mia left, search right) from 768 px, not 1024 (mockup
  `assets/mamawiki/mockups/mia-768/`, option A). Mia cutout re-cut (old one had a baked 4 to 5 px outline).
  `.mia-img` needs `max-width: none` or the global img rule squashes her.
- 2026-12-03: MamaWiki brief written (`docs/memos/mamawiki-brief.md`). As built = D3 model A (≈220 policies at M6);
  model B (policyholder extras) needed for ≈600. Launch guides target ≈3.0M searches/yr (not the 9.23M total). Video-heavy
  mix needs ≈300k users for 90k activated. Budget envelope assumes IVA not recoverable (≈€113k incl. IVA).
