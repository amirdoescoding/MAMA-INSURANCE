# DESIGN: Mama look and feel

Single source for every visual deliverable: the tool, the memo, the deck, the dashboard.
Sources: `assets/Brand kit/Mama brand kit for the squad.docx`, the company deck, and mamainsurance.it/it
(measured 2026-11-24).

![Mama design board](../assets/design/mama-design-board.png)

## Colours

| Token | Hex | Use |
|---|---|---|
| `--orange` | `#D73E17` | Main buttons, the key word, the m, full orange sections |
| `--ink` | `#212121` | Titles, descriptions |
| `--black` | `#000000` | Body text, payoff, links |
| `--white` | `#FFFFFF` | Backgrounds, text on orange |
| `--grey` | `#BFBFBF` | Small secondary details |
| `--m-light` | `#FF957C` @ 24% | Only the m on orange |
| `--bar` / `--note` | `#E6E6E6` / `#8A8A8A` | Charts only: bars (the one that matters in orange), notes |

- Orange highlights **one thing at a time**. If everything is orange, nothing is.
- The site also uses a cream surface `#FCF7F1` for small cards and accent blues/greens in single sections.
  We stick to the brand kit palette; cream is allowed for small cards only.

## Type

- **DM Sans** for everything (Google Fonts): 400 text, 500 lead, 700 titles and numbers.
- **Neulis Cursive Bold** only for short highlights (2nd title line, label). Not on Google Fonts:
  fallback is **Playpen Sans 800** (Google Fonts, OFL, the closest of 12 compared), then DM Sans Bold, in the
  same colour. Never for body or numbers.
- **Title pattern:** two lines. Line one DM Sans Bold, ink. Line two orange, cursive. E.g. "Casa in ordine / senza pensieri".
- Scale seen on site (desktop → mobile): H1 54 → 32, H2 48 → 28, H3 22, lead 26/500 grey `#434343`, body 16/24.
  Tight title leading (1.0 to 1.1), slight negative tracking.

## Layout and components

- Mobile first (Exhibit 5). Text aligned left. Generous white space, 16 px side gutter on phone.
- Section blocks: radius 20 px, no borders. Small cards: radius 15 px, soft shadow `0 4px 10px rgba(0,0,0,.15)`.
- **Quote CTA** (copy the site): orange fill, white text, radius 12 to 15 px, height 48 to 64 px, two lines:
  **"Calcola il tuo prezzo"** (bold) + "in 1 minuto" (small). One per screen.
- Secondary buttons: white with orange or ink text. No icons as filler.
- **The m** (`assets/Brand kit/Mama m.svg`) is the only graphic: big, bleeding off the edge. Full orange on white,
  5% opacity behind content, `#FF957C` 24% on orange. No boxes, lines, shadows or decorative icons to fill space.
- **Logo:** `Mama logo orange.png` on light, `Mama logo white.png` on orange. Proportional resize only, free space around.
- Payoff when needed: "**Insurance,** made simple". Address: mamainsurance.it.

## Motion and feel (Emil Kowalski rules, enforced)

- **Every animation needs a job:** feedback, spatial context or a state change. Cut pure decoration.
  Don't animate actions people repeat 100+ times a day, or anything triggered by the keyboard.
- **Easing:** never use ease-in on UI. Use ease-out for entering and exiting elements, and ease-in-out only for
  elements already on screen that move or morph. Default curve token: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`.
- **Timing:** keep standard UI under 300 ms. Buttons 100 to 160 ms, tooltips 125 to 200 ms, dropdowns 150 to 250 ms.
  Make spinners spin fast. Delay the first tooltip, then open adjacent ones with 0 ms delay.
- **Origin-aware:** dropdowns, popovers and menus scale from their trigger (`transform-origin` set at the trigger),
  never from the centre. Modals stay centred.
- **Physics:** never animate from `scale(0)`; start at `scale(0.95)`. Buttons get `scale(0.97)` on `:active`.
  Add a 2 px blur during awkward crossfades.
- **Interruptible:** use CSS transitions or springs, not keyframes, for anything a user can reverse.
  Capture pointer events on drag and ignore extra touch points. Dismiss drawers on flick velocity (> 0.11) or distance.
- **Performance:** animate only `transform` and `opacity`. Never update a parent CSS variable during a drag.
- **Edge cases:** wrap hover effects in `@media (hover: hover) and (pointer: fine)`. Honour
  `prefers-reduced-motion` by cutting movement and keeping fades.
- Review motion at 2 to 5x slow motion in DevTools, then again the next day.

## Design system enforcement (agents must follow)

- **Semantic tokens only.** Name colours, spacing, radius and motion by role (`--color-action`, `--color-text`,
  `--surface-card`, `--radius-card`, `--duration-fast`, `--ease-out`). Raw hex, px or ms values live only in the
  token file. Components never use them directly.
- **Strict, type-safe props.** Every component has typed props (TypeScript `Props` interface in Astro), with unions
  for variants (`variant: 'primary' | 'secondary'`). No free-form `class` or `style` passthrough that bypasses tokens.
- **Lint rules:** Stylelint bans raw colours and durations outside the token file and bans `ease-in`. ESLint plus
  `astro check` with strict TypeScript.
- **CI fails on misuse:** a GitHub Action runs `astro check`, lint and build on every PR. A token or prop
  violation fails the PR.
- **Document every component:** a short comment block on top of each component says when to use it, when not to,
  and its variants. Keep a `site/COMPONENTS.md` index.

## Tone of voice (Italian for anything users see)

| Do | Don't |
|---|---|
| "Ti copre se si rompe un tubo" | "Garanzia danni da acqua condotta" |
| Short sentences, one idea each | Long clauses, jargon |
| Light irony ("TV fritta", "Ci pensa Mama") | Jokes about people's misfortune |
| Say what's free, what isn't, what's not covered | Hidden conditions |
| Offer insurance as optional, separate | Pushy upsell, fake urgency |
| Commas, colons, full stops | Dashes |

## Quote link

```
https://www.mamainsurance.it/?utm_source=mama_tools&utm_medium=<tool_name>&utm_campaign=albert_bdd
```
Same tags everywhere. Log every click as a funnel event.

## Exhibit 5: definition of done for the tool

- [ ] Works on a phone, first-time user, no explanations
- [ ] Core task < 3 min, no purchase, no mandatory sign-up
- [ ] One clear Mama quote button, tracked by source
- [ ] Marketing consent asked separately from the task
- [ ] Disclaimer wherever it gives legal, fiscal or technical advice
- [ ] Each funnel step recorded in a simple dashboard
- [ ] Looks like Mama: tone, colours, plain language (this file)

## MamaWiki addendum

- **Logo is a lockup, not a redraw.** Brand kit: resize the Mama logo only proportionally. Never stretch, recolour,
  redraw it or add effects, and leave free space around it. All the identity comes from how "wiki" is set: Playpen
  Sans 800 (the cursive fallback). v1 (plain DM Sans) was rejected as dull. **Final: variant D**
  ("post-it", a white-on-orange "wiki" label tilted 8° at the top right), chosen by the user 2026-12-02:
  `assets/mamawiki/mamawiki-logo-{orange,white}.png`. The label gets hard to read below ~40 px logo height, so in
  the header use ≥ 40 px, and at favicon size use the Mama m alone (`site/public/favicon.svg`). Older rounds are in
  `v1/` and `v2/`.
- **wikiHow structure, Mama look.** We borrow the structure: numbered steps, one picture per step, "Cosa ti serve",
  tips and warnings, difficulty and time. We don't borrow its colours, logo or illustration style.
- **Step illustrations are content.** This is the one exception to the "no graphics" rule: one illustration per step,
  in the brand palette, showing the action. No decorative art.
- **Guide page order:** two-line title → summary, difficulty, time → "Cosa ti serve" → numbered steps → tips and
  warnings → "Hai risolto?" → CTA block (only here) → related guides → disclaimer.
- Quote link uses `utm_medium=mamawiki`.

## Files

- Board: `assets/design/mama-design-board.png` (philosophy: `assets/design/philosophy.md`)
- Logos, m: `assets/Brand kit/`. MamaWiki lockup: `assets/mamawiki/`
