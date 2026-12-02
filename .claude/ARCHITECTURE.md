# Architecture Overview

Living map of the repo. Update when the structure changes.

## 1. Project structure

```
MAMA-INSURANCE/
├── .claude/              # Agent setup: CLAUDE.md, DESIGN.md, MEMORY.md, RESTART.md, TODOS.md, agents/, skills/
├── assets/
│   ├── Brand kit/        # Logos (orange, white), Mama m.svg, brand kit docx, company deck pptx
│   ├── design/           # Brand reference board (canvas-design)
│   ├── mamawiki/         # MamaWiki logo lockup (orange, white, board)
│   └── videos/           # Screen recordings
├── data/                 # D1 Household survey, D2 Search demand, D3 Funnel benchmarks (xlsx, synthetic)
├── docs/                 # Case brief, data analysis report, research, extracted/ (text of binary docs)
│   ├── memos/            # Brainstorm and strategy memos
│   └── mamawiki/         # MamaWiki sitemap, IA, AI-visibility spec
├── site/                 # MamaWiki Astro site (Vercel root directory)
├── graphify-out/         # Knowledge graph, local only (gitignored)
└── .graphifyignore       # Paths kept out of the graph
```

## 2. Flow

```
D1, D2, D3 + public data ──> analysis ──> strategy memo, marketing plan, pitch
                                            │
Short-form video ─┐
Google / AI chats ─┴─> MamaWiki guide ──> last step ──> "Hai risolto?" (activated)
                                                            ├──> CTA "Calcola il tuo prezzo" (UTM) ──> mamainsurance.it ──> policy
                                                            └──> separate marketing consent
       every step logged (page_view, guide_last_step, resolved_tap, consent_given, quote_click) ──> PostHog funnel
```

## 3. Tool stack

MamaWiki (2026-12-02), scaffolded in `site/` (placeholder page only):
- **Astro** static site, guides as Markdown content collection, `@astrojs/sitemap` for `sitemap.xml`.
- `robots.txt` allowing AI crawlers, `llms.txt`, JSON-LD per page type (spec in `docs/mamawiki/sitemap.md`).
- **PostHog** free plan: custom events + funnel dashboard.
- **Vercel** (free) project `mamawiki`: root directory `site`, Node 24.x, GitHub connected (previews per push, `main` = production). Temporary URL `mamawiki.vercel.app`, own domain TBD. We can't deploy on mamainsurance.it.
- Guardrails: semantic tokens, typed props, Stylelint/ESLint, CI check (rules in `.claude/DESIGN.md`).
Constraints: mobile first, public link, follows `.claude/DESIGN.md`.

## 4. External

- mamainsurance.it: every policy is sold there; quote link carries `utm_source=mama_tools&utm_medium=mamawiki`.

## 5. Last update

2026-12-02
