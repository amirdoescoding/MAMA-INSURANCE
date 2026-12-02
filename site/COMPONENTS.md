# Components

| Component | Use it for | Don't use it for |
|---|---|---|
| `layouts/Base.astro` | Every page: head, header with IT/EN switch, footer, tracking init. Pass `altUrl` for the other language, `jsonLd` for schema.org nodes (`src/lib/jsonld.ts`). Sets canonical and hreflang | |
| `components/SearchBar.astro` | Guide search on home: any word matches (first 4 letters), ranked by hits; arrows, Enter, Esc; empty state shows `popular` chips and `browse` links; logs `search` after a 1.2 s pause or on submit | Full-text search: add Pagefind past ~50 guides |
| `components/CategoryTile.astro` | Category grid on home. Optional `image` (first guide hero) as a photo strip. No `href` = "In arrivo", no photo | Guide lists |
| `components/GuideCard.astro` | Guide in a list. `size: 'large' \| 'compact'`. Falls back to the first step drawing without a hero photo | |
| `components/ResolvedPrompt.astro` | End of every guide: "Hai risolto?", the one quote CTA, the "No" branch with feedback, marketing consent | Anywhere mid-guide. Without `bridge` it shows no CTA (nat-cat) |
| `views/*View.astro` | One view per page type, shared by IT and EN routes | |

Tokens live in `src/styles/tokens.css` only. Stylelint fails on raw colours, raw durations and `ease-in` elsewhere.
Events (`src/lib/track.ts`): `guide_view`, `guide_last_step`, `resolved_tap`, `quote_click`, `guide_feedback`,
`consent_given`, `search`.
