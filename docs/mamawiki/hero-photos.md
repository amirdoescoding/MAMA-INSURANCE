# Hero photos to find (by hand)

One landscape photo per guide, shared by IT and EN. Pick from **Pexels** or **Unsplash** (free licence, no
attribution required, but we credit anyway). No automated scraping: search, pick, download by hand.

**Rules:** landscape, at least 1600 px wide, crops well to 16:9 and to a phone square. Real Italian-looking homes if
possible (tiles, radiators, shutters). No faces in close-up, no brand logos, no staged "stock smile". Warm daylight
fits the cream and orange palette.

**How to add one:** save as `site/src/assets/guides/<key>-hero.jpg`, then in both the IT and EN `.md` add:

```yaml
heroPhoto: ../../../assets/guides/<key>-hero.jpg
heroCredit: Photo by <Name> on Pexels (Pexels licence), <url>
```

| Key (`translationOf`) | Guide (IT) | What the photo shows | Search terms | Done |
|---|---|---|---|---|
| muffa-bagno | Muffa in bagno | **Already in place.** Credit missing: find the source of `muffa-bagno-hero.png` and fill `heroCredit` | | [ ] |
| perdita-acqua | Come trovare una perdita d'acqua | Drip under a sink, or a hand on a water meter | water leak sink, water meter, perdita acqua | [ ] |
| macchia-soffitto | Macchia d'acqua sul soffitto | Brown water stain on a white ceiling | water stain ceiling, ceiling damage | [ ] |
| lavandino-intasato | Lavandino intasato | Kitchen sink with a plunger, or standing water | clogged sink, plunger sink | [ ] |
| lavatrice-non-scarica | Lavatrice che non scarica | Front-loader with water in the drum, door open | washing machine water, laundry machine front | [ ] |
| danno-vicino | Chi paga se l'acqua finisce al vicino | Apartment building stairwell or two doors on a landing | apartment hallway doors, condominio scale | [ ] |
| voltura-luce | Voltura della luce | Electricity meter or a hand flipping a light switch in an empty room | electricity meter, light switch empty apartment | [ ] |
| checklist-trasloco | Checklist per il trasloco | Labelled boxes and a written list | moving boxes checklist, packing list | [ ] |
| organizzare-trasloco | Come organizzare un trasloco | Stacked boxes in an empty Italian flat | moving boxes apartment, moving day | [ ] |
| deposito-cauzionale | Deposito cauzionale | Keys handed over on a table, or keys + contract | house keys handover, keys contract table | [ ] |
| disdetta-affitto | Disdire il contratto d'affitto | Envelope / letter on a table, apartment in background | letter envelope desk, rental contract | [ ] |
| caldaia-blocco | Caldaia in blocco | Wall-mounted gas boiler with display | gas boiler wall, combi boiler | [ ] |
| revisione-caldaia | Revisione caldaia | Technician's hands with tools near a boiler (no face) | boiler service technician, heating maintenance | [ ] |
| sicurezza-porta | Allarme e porta blindata | Front door with a solid lock, or an alarm keypad | front door lock, alarm keypad | [ ] |
| dopo-furto | Cosa fare dopo un furto | Calm image: door frame with a damaged lock, no mess or drama | broken door lock, door frame damage | [ ] |
| autolettura-gas | Autolettura del gas | Close-up of a gas meter with readable digits | gas meter, meter reading | [ ] |
| salvavita | Il salvavita scatta sempre | Electrical panel with a hand on a breaker lever | electrical panel breaker, fuse box | [x] |
| spese-condominiali | Spese condominiali | Papers and a calculator on a table, apartment block window | bills calculator table, apartment building | [x] |
| grondaie | Pulire le grondaie | Gutter full of leaves seen from a ladder, gloved hand | gutter leaves, gutter cleaning | [x] |
| alluvione | Alluvione in casa: prepararsi | Calm image: emergency bag and documents in a waterproof pouch, no disaster photos | emergency kit, waterproof documents | [x] |
