# MamaWiki: the brief

**Mama Tools squad, Albert School BDD. 3 December 2026. Internal reference; the 4-page strategy memo is cut from it.**

Tags: **[D1]** household survey, **[D2]** search demand, **[D3]** funnel benchmarks (all synthetic, case data, figures
from `docs/Mama Tools - Data analysis report.pdf`). **[web]** public source, listed at the end. **[site]** read on
mamainsurance.it on 2026-12-02. **Assumption** = our estimate, no source. Prices are ex VAT unless stated.

---

## 1. In one paragraph

MamaWiki is a free, Mama-branded site of short Italian how-to guides for home problems: mould in the bathroom, a
washing machine that won't drain, a boiler in lockout, a move, a deposit. People find a guide through a short video,
on Google or in an AI chat. They fix the problem. At the end we ask "Hai risolto?". Only after that tap do we show one
button to a Mama quote on mamainsurance.it, plus a separate, unticked marketing consent box. Mama protects the home
(the policy) and teaches you to look after it (MamaWiki). The guides are useful with no purchase and no sign-up.

**What it has to hit (case brief):** 90,000 activated users and 600 policies started from the tool by month 6, on
€120k for months 1 to 6, with a credible path to a 12-month cost per policy under €110 (paid channels today: about
€70).

**The honest headline:** the targets work only if MamaWiki gives policyholders something extra (D3 "model B"). As
built today it is closer to "free for all + one button" (model A), which gives about a third of the policies. Deciding
what policyholders unlock is the most important open decision. See sections 7 and 8.

---

## 2. The problem

Mama has to reach Italians who have never searched for home insurance and turn some of them into customers without
losing their trust.

**They think they are covered when they are not.** 43% of respondents say they are insured, but only 14% have a real
multirisk policy. Of 113 mortgage holders, 58 have only the fire cover the bank required, and 15 don't know what their
policy covers [D1]. In the real market, about half of Italian homes have fire cover (49% in 2025, ANIA via Facile.it;
the case quotes 52%) and about 7% have nat-cat cover [web].

**The first barrier is a wrong belief, not price.** One uninsured person in three (33%) thinks someone else already
covers them: the landlord, the building, their parents, the bank's fire policy. Among tenants it is 53% (49 of 92).
Price comes second at 19% [D1].

**They don't search for insurance, so Mama can't find them where it buys traffic today.** 77% of respondents have
never searched for home insurance online [D1]. "Mama insurance" gets 210 searches a month [D2]: nobody outside the
market knows the brand.

**Where Mama buys today is crowded and expensive.** Generic insurance keywords cost €4.29 a click with competition
0.82 out of 1 [D2]. Half of Mama's policies come from comparison sites at about €75 each, a third from Google search
at €62 [D3]. Every insurer bids on "assicurazione casa".

**But people do search for their home problems, at the moment it hurts.** The task that wastes most time is repairs,
leaks, damp and finding a tradesperson (21% of answers, 7.0 hours a month), and it is the one closest to a home claim
[D1]. The moment matters more than the profile: among uninsured people with no life event only 5% are open to home
insurance; after a move 18%, a new lease 29%, a renovation 41%, buying a home 45% [D1, small groups of 17 to 27].

**So the job is:** meet people at the home problem or the life moment, help them for real, and only then tell them
what Mama does, in plain words.

---

## 3. The concept

**A mum protects and teaches.** Mama's name already carries it. The policy protects; MamaWiki teaches. It's the same
voice in both: short sentences, light irony, nothing hidden.

**wikiHow structure, Mama look.** We borrow the structure people already know: numbered steps, one drawing per step,
"Cosa ti serve", tips and warnings, difficulty and time. We don't borrow wikiHow's colours, logo or art.

**The funnel, step by step**

| Step | What the person does | What we measure |
|---|---|---|
| Awareness | Sees a short video (one home problem solved in under 45 s, ending on the guide, not on insurance) | Views, profile clicks |
| Arrival | Opens a guide from the video, Google or an AI chat answer | `page_view` (user) |
| Core task | Follows the steps to the end | `guide_last_step` |
| Activation | Taps "Hai risolto?" yes or no | `resolved_tap` (activated) |
| Offer | Sees one orange button "Calcola il tuo prezzo, in 1 minuto", only now | `quote_click` (quote, UTM `utm_medium=mamawiki`) |
| Consent | Ticks a separate, unticked box to hear from Mama | `consent_given` |
| Policy | Buys on mamainsurance.it (never on MamaWiki) | Mama's own data, by UTM |

If the answer is "No", the person picks what went wrong (multi-select, each tap saved). That tells us which guide to
fix, and it's the natural place to say what Mama's 24/7 home assistance does (see section 8).

**Scope: home only.** Mama sells home cover only (Casa, Contenuto, Casa + Contenuto) [site]. Nat-cat and accident
cover are "in development" (company deck, slide 12). A flood-prep guide is fine as content, but it has no quote button
and no consent box.

**What exists today (3 December 2026).** 20 guides live in Italian and English, on an Astro site on Vercel, with
every funnel step tracked in Umami. Each guide has a disclaimer, and guides that touch electricity, gas, structure or
heights add a "Quando chiamare un professionista" box. Legal and technical claims were checked against primary sources
(`docs/mamawiki/research/`).

---

## 4. The data behind it

### 4.1 Demand: people search for the problem, not the policy

| Keyword type [D2] | Keywords | Searches per year | CPC (volume-weighted) | Competition |
|---|---|---|---|---|
| Home tasks | 30 | 9,232,000 | €0.81 | 0.43 |
| Generic insurance | 14 | 722,000 | €4.29 | 0.82 |
| Branded | 6 | 106,000 | €1.78 | 0.56 |

Home-task searches are **13 times** insurance searches, at **one fifth** of the click price. That is the market signal.
It is not our addressable demand: 3.8M of the 9.2M are taxes (IMU, TARI, cedolare secca, bonus) and 862k are "visura
catastale", which link weakly to a policy and which we left out on purpose.

**What the 20 launch guides actually target: about 3.0M searches a year**, or about 2.9M if we drop the two keywords
that are really insurance terms ("rc capofamiglia", "assicurazione catastrofale casa") [D2, sum of the sitemap table].

| Guide (top 8 by volume) | D2 keyword | Searches/yr | CPC |
|---|---|---|---|
| Autolettura del gas | autolettura gas | ≈601k | €0.30 |
| Come organizzare un trasloco | trasloco | ≈328k | €1.49 |
| Voltura della luce | voltura luce | ≈269k | €1.18 |
| Come togliere la muffa dal bagno | come togliere la muffa | ≈265k | €0.41 |
| Allarme e porta blindata | porta blindata + allarme casa | ≈395k | €1.63 / €2.67 |
| Lavatrice che non scarica | lavatrice non scarica | ≈178k | €0.29 |
| Caldaia in blocco | caldaia in blocco | ≈143k | €1.15 |
| Lavandino intasato | lavandino intasato | ≈119k | €0.89 |

Two guides (salvavita, grondaie) have no D2 or D1 keyword behind them. We kept them for the insurance bridge and say
so in the sitemap.

### 4.2 Pain: the biggest home chore is the one closest to a claim

| Most time-consuming task [D1] | Share | Hours/month | Open to insurance (4–5/5) | Link to home insurance |
|---|---|---|---|---|
| Repairs, leaks, damp, tradespeople | 21% | 7.0 | 20% | Strong: water is the typical claim |
| Bills, utilities, switching | 16% | 6.5 | 12% | Weak |
| Cleaning and chores | 16% | 5.6 | 12% | None |
| Moving house | 11% | 7.6 | 21% | Strong: a life moment |
| Deadlines, documents, boiler | 10% | 6.5 | 17% | Medium |
| Condominio | 10% | 6.3 | 4% | Medium |

We built the launch list around the two strong rows (water and moving), then boiler, security and the condo.

### 4.3 Timing: two seasons, and month 1 falls in the first

Repairs, mould and boiler breakdowns peak from November to January; moves, utility transfers and new leases from June
to September; August is low for everything [D2]. "Come togliere la muffa" peaks in January at three times its August
level. A launch in winter starts on the water and boiler guides; summer switches to moving and renting.

### 4.4 Conversion: the model and the channel decide everything

D3 gives four ways to run a free tool (per 1,000 users, average channel):

| Model [D3] | Activated | Consents | Quotes | Policies | Policies per 1,000 activated |
|---|---|---|---|---|---|
| A. Free for all + banner | 380 | 46 | 9.5 | 0.86 | 2.3 |
| **B. Free core, extras for policyholders** | **360** | **65** | **21.6** | **2.38** | **6.6** |
| C. Free after sign-up | 200 | 60 | 8.0 | 0.64 | 3.2 |
| D. Paywall on the core | 90 | 23 | 6.3 | 0.63 | 7.0 |

Only B makes the targets add up: 90,000 activated × 6% quote × 11% close ≈ **594 policies**. With A, the same 90,000
activated give about **200**. B also has the most returning users (14% a month against 6 to 10%) [D3].

And the channel (model B, per 1,000 users):

| Channel [D3] | Activated | Policies | Max € per user to stay under €110 |
|---|---|---|---|
| Partners (agencies, notaries, property managers, banks) | 468 | 4.48 | €0.49 |
| Word of mouth | 450 | 3.56 | €0.39 |
| Organic search (SEO) | 414 | 3.01 | €0.33 |
| Paid social | 324 | 1.82 | €0.20 |
| PR and press | 342 | 1.81 | €0.20 |
| Creators and influencers | 306 | 1.51 | €0.17 |
| Organic social and short video | 288 | 1.33 | €0.15 |

Two things follow. A how-to site is an SEO and word-of-mouth product, which are D3's second and third best channels.
And short video, our launch engine, is D3's weakest converter: it has to stay cheap, and its job is to bring people to
guides that then rank and get shared.

### 4.5 Market facts that support the idea [web]

- 70.8% of Italian households own their home, 20.5% rent (ISTAT, 2021 census).
- 94.5% of comuni are exposed to landslide, flood or erosion risk (ISPRA, July 2025); about 7% of homes have nat-cat
  cover (ANIA). Content for later, once Mama sells nat-cat.
- Trust in insurers scores 59.5 out of 100 and insurance literacy 54 out of 100 (IVASS, 2021): plain explanations fill
  a real gap.
- In a light search we found no free consumer home tool from Italian direct insurers (Allianz Direct, Prima, Poste,
  Genertel, Verti, Zurich Connect). Unverified, to check before the memo.

---

## 5. Why it fits the Mama brand

| Brand rule (brand kit, mamainsurance.it) | How MamaWiki applies it |
|---|---|
| "Insurance, made simple" | Plain-language guides; the insurance explainers use the same voice |
| Tone: short sentences, light irony, say what's free and what isn't | Guides open with the answer, one action per step; the CTA says the quote is free and optional |
| Offer insurance as optional and separate, no pushy upsell | One button per page, after "Hai risolto?", never mid-guide; consent is its own block |
| Orange highlights one thing at a time; DM Sans; the m as the only graphic | Orange is kept for the quote button and the key word in titles; the only extra drawings are step illustrations, which are content |
| Logo resized only proportionally, never redrawn | MamaWiki is a lockup: the Mama logo untouched, plus a tilted "wiki" label |
| Mia, the AI assistant who runs the quote | Mia appears on the home page and gives the tip in each guide, so the person meets her before the quote |

**The pattern we borrow.** UniSalute's app has an open section for non-clients (vision, hearing, sleep tests) and keeps
the paid part separate [web]. Credit Karma's model is utility first, then a recurring visit, then an offer [web].
MamaWiki is utility first, a guide they come back to each season, and an offer only after it has helped.

**The brand risk we avoid.** The case names a free tool that feels like a trap as a risk. The rule "CTA only after the
problem is solved" exists for that. Mama also gains: every guide is a page that carries Mama's name to people who have
never heard it, at the moment Mama was useful to them.

---

## 6. How it solves the problem

**Reach (people who never searched).** We go where they already are: their problem on Google, the answer in an AI chat,
a short video. They never have to type "insurance".

**Trust before the offer.** The guide solves the problem first. The page order is fixed: title, summary, "Cosa ti
serve", steps, tips and warnings, "Hai risolto?", then the one CTA, related guides, disclaimer.

**A real bridge, guide by guide.** Each guide links to one cover Mama actually sells, checked against mamainsurance.it.
If Mama doesn't sell it, there's no button.

| Guide | Bridge (what Mama covers) [site] |
|---|---|
| Mould, leak, ceiling stain, washing machine | Danno da acqua condotta (only when the damp comes from a leak) |
| Blocked sink, boiler in lockout, salvavita | Assistenza casa: plumber or electrician 24/7, gas technician within 24 h, up to €250 per claim |
| Moving, deposit, ending a lease, voltura | Tenant and contents cover, RC Rischio Locativo |
| Alarm and armoured door, after a burglary | Furto in casa (Contenuto) |
| Water at the neighbour's | RC Famiglia (damage to others) |
| Gutters | Eventi atmosferici, with no promise on damage from poor upkeep |
| Flood prep | **None**: no CTA and no consent (Mama doesn't sell nat-cat yet) |

**Correcting "someone else covers me", gently.** The tenant guides already name what a tenant can cover: Mama
Contenuto for their own things and theft (moving guides), RC Rischio Locativo for damage to the landlord's home
(deposit guide). Next step (not built yet): one plain line in those guides saying that the landlord's policy covers
the building, not the tenant's things. That answers the 53% belief among tenants inside a guide they came for.

**Found by AI, not only Google.** `robots.txt` allows AI crawlers, `llms.txt` lists the guides, each page has JSON-LD
(Article, HowTo, Breadcrumb), and every section opens with a one-sentence answer. This makes pages easy to cite. It
doesn't guarantee a ranking, and Google no longer shows HowTo rich results.

**Every step is measured.** Events `page_view → guide_last_step → resolved_tap → quote_click`, plus `consent_given`,
`guide_feedback` and `search`, each tagged with guide and category, go to a Umami funnel (cookieless, so no cookie
banner). The quote link always carries `utm_source=mama_tools&utm_medium=mamawiki&utm_campaign=albert_bdd`.

**Exhibit 5 checklist (the case's definition of done)**

| Item | Status |
|---|---|
| Works on a phone, first-time user, no explanation | Built mobile first; tested at 360 to 1440 px. Outside testers pending |
| Core task under 3 minutes, no purchase, no sign-up | Yes by design; time to be measured with testers |
| One Mama quote button, tracked by source | Yes, UTM + `quote_click` |
| Marketing consent separate from the task | Yes, own block, unticked |
| Disclaimer on legal, fiscal, technical advice | Yes, every guide, plus the professional box |
| Each funnel step in a simple dashboard | Yes, Umami funnel |
| Looks like Mama | Yes, brand kit tokens enforced by lint and CI |

---

## 7. Why MamaWiki beat the other ideas

On 1 December we scored 13 ideas on five criteria, 1 to 5 each: reach to never-searchers (R), demand (D), bridge to
insurance (B), ease to build (E), creativity (C). MamaWiki came the next day. Our own scoring, same criteria:

| Idea | R | D | B | E | C | Total |
|---|---|---|---|---|---|---|
| **MamaWiki** | 5 | 5 | 4 | 4 | 3 | **21** |
| Scuola di Casa + Patentino | 4 | 3 | 5 | 4 | 4 | 20 |
| Dottor Muffa (stain → cause, fix, who pays) | 5 | 5 | 3 | 3 | 4 | 20 |
| Importa + Radiografia polizza | 4 | 2 | 5 | 3 | 5 | 19 |
| Il Tribunale di Mama | 4 | 3 | 4 | 3 | 5 | 19 |
| Mama Inside (partner widget) | 5 | 4 | 4 | 3 | 3 | 19 |
| Rischio casa per indirizzo (ISPRA + INGV) | 4 | 3 | 4 | 3 | 3 | 17 |

(Full table of 13 in `docs/memos/tool-brainstorm-2026-12-01.md`.)

The margin is small, so the score alone doesn't decide it. What decides it:
- **It absorbs the best finalist.** Dottor Muffa is, in effect, one MamaWiki guide. MamaWiki repeats that across 20
  problems and two seasons instead of betting on mould alone (whose condensation cases have no insurance link).
- **It is a platform for the others.** Scuola di Casa's "who pays" scenarios fit as guides (one is live: water at the
  neighbour's). Mama Inside becomes the way partners embed guides. Radiografia polizza can become a policyholder extra.
- **It needs no document, no address and no data from the user** to be useful, so the core task stays under 3 minutes.
- **Its weak spot is creativity.** How-to content is a known format. We make up for it with the Mama voice, Mia, and
  the timing of the offer.

---

## 8. Costs and economics

### 8.1 What the money can buy (ceilings from D3)

- €120k ÷ 600 policies = **€200 per policy at month 6** [D3]. Month 6 alone can never be under €110.
- To be under €110 at 12 months we need **1,091 / 1,273 / 1,455 policies** in total if months 7 to 12 cost €0 / €20k /
  €40k [D3]. With a lean €20k, that is **about 670 more policies in months 7 to 12**, almost without paid media.
- Max spend per user to stay under €110: partners €0.49, word of mouth €0.39, SEO €0.33, paid social €0.20, creators
  €0.17, short video €0.15 [D3]. Buying Google clicks on home keywords (€0.81 average) would cost about €270 per policy;
  only a few stay under €0.33 (lavatrice non scarica €0.29, autolettura gas €0.30, deposito cauzionale €0.31) [D3].

### 8.2 A funnel that reaches month 6 (scenario, model B)

Users by channel are an **assumption**; the rates per 1,000 users are D3's.

| Channel | Users (assumption) | Activated | Policies (model B) |
|---|---|---|---|
| Short video, organic | 90,000 | 25,900 | 120 |
| Paid social (boosting the best videos) | 60,000 | 19,400 | 109 |
| Creators | 50,000 | 15,300 | 76 |
| SEO | 40,000 | 16,600 | 120 |
| Partners | 25,000 | 11,700 | 112 |
| Word of mouth | 25,000 | 11,300 | 89 |
| PR | 10,000 | 3,400 | 18 |
| **Total** | **300,000** | **≈103,600** | **≈644** |

- The case's 250k users assume the average 36% activation. A mix heavy on video activates less (about 35% here), so we
  plan for **300k users**, not 250k.
- **Under model A** (no policyholder extras) the same traffic gives roughly **220 policies** (scaled by D3's 2.3 vs 6.6
  per 1,000 activated). That is about €545 per policy at month 6. This is why the freemium line matters.
- D3 counts activation as "completes the core task". Ours is stricter: the last step **and** a voluntary tap on "Hai
  risolto?". Using D3's rates for it is an **assumption**. The first check in month 1 is the tap rate per guide in Umami.

### 8.3 Budget envelope, months 1 to 6

All lines are **assumptions** pending the marketing plan, which owns the monthly table. We show IVA because Mama
probably can't recover it: insurance and insurance intermediation are VAT-exempt in Italy (art. 10 DPR 633/1972), so
input VAT on marketing is mostly a cost. Confirm with Mama's finance team.

| Bucket | What it pays for | Ex VAT | Incl. 22% IVA |
|---|---|---|---|
| Short-form video | Freelance editor, music and stock licences, props; 3 to 4 videos a week | €18,000 | €21,960 |
| Creators | About 15 Italian home and DIY micro-creators, paid per video | €20,000 | €24,400 |
| Paid social | Boosts on the best organic videos only, capped at €0.20 per visit | €15,000 | €18,300 |
| Guides | About 40 new guides: writing, review by a plumber, electrician or lawyer, step drawings | €16,000 | €19,520 |
| Partners | Property managers, agencies, notaries: co-branded guides and QR kits | €6,000 | €7,320 |
| PR | Launch and seasonal stories (winter mould, summer move) | €5,000 | €6,100 |
| Hosting and analytics | Vercel Pro, a paid Umami tier, the domain | €1,000 | €1,220 |
| Testing and contingency | Outside testers, fixes, buffer | €12,000 | €14,640 |
| **Total** | | **€93,000** | **€113,460** |

Months 7 to 12, about **€20,000 incl. IVA**: guide updates and new guides, one video a week, hosting, partner
commissions. No paid media. That puts us on the 1,273-policy row.

### 8.4 Where the extra 670 policies in months 7 to 12 come from

They must come from channels that cost almost nothing per user: SEO (guides that rank by then), partners paid on
commission, word of mouth, people who come back to MamaWiki (14% a month in model B) and the consents already
collected (18% of activated users) [D3]. D3 doesn't say how returns and consents turn into policies; we will state that
assumption in the memo and test it. Word of mouth alone won't do it: 4% of activated users share, so even 2 new users
per share is 8 per 100 activated [D3].

**Mama premiums.** Plans start from €4.90 (Contenuto) and €9.90 (Casa) a month [site]. The site doesn't say whether
the price includes the insurance premium tax. Insurance premiums carry no VAT in Italy; they carry the separate premium
tax. We quote the site's prices as shown and say so. (The company deck says €4.99 for tenants; we use the site.)

---

## 9. Problems, caveats and our answers

| # | Problem | Why it matters | Our answer | What we watch (trigger) |
|---|---|---|---|---|
| 1 | **No policyholder extras yet, so we are model A, not B** | About 220 policies instead of about 600 by month 6 [D3] | Decide the freemium line before the pitch. Candidates: saved guides and seasonal reminders ("Mama ti ricorda" boiler service in autumn, gutters before rain), a "Chiedi a Mama" question to an expert, and on a "No" answer the 24/7 Assistenza casa that comes with the policy | Quote rate per activated user: below 4% at month 2 means the extra isn't pulling |
| 2 | **SEO is slow on a new domain** | Guides can take 6 to 12 months to rank (assumption, common SEO experience); D3's best organic channel arrives late | Months 1 to 6 run on video, creators and partners. Guides are written to rank from day 1 (answer first, schema, one topic per page) | Google Search Console impressions per guide each month; zero growth by month 3 = rewrite titles and summaries |
| 3 | **Short video converts worst** | 1.33 policies per 1,000 users, €0.15 ceiling [D3] | Video is cheap and owned by the squad; paid spend boosts only videos that already work organically. Every video ends on a guide, not on insurance | Cost per activated user by channel; paid social above €0.20 per visit = pause it |
| 4 | **AI answers replace clicks** | People get the answer in ChatGPT or Gemini and never visit | Citable pages (robots.txt allows AI crawlers, llms.txt, JSON-LD, answer-first text) and the Mama name inside the answer. Mama is also building a quote MCP (deck slide 9); MamaWiki is the "do I need it?" content before that "how much?" step | AI referrals as a share of visits (by referrer); falling visits with rising impressions = AI is answering for us |
| 5 | **Intent gap: fixing a sink isn't shopping for insurance** | The offer can feel off topic | Only one bridge per guide, the one that matches the problem (section 6). The offer comes after success. Consent is for later, timed nudges (renewal, season) | Quote click rate per guide; under 1% of activated for a guide = rewrite or drop its bridge |
| 6 | **The searcher may not own the problem** | A tenant with mould may think it's the landlord's job | That is our target belief. Tenant guides explain what the landlord's policy doesn't cover, and the tenant plan starts from €4.90/month [site] | Share of quotes from tenant guides |
| 7 | **Mould from condensation has no insurance link** | Our biggest guide by D1 pain could bridge to nothing | The guide says it plainly: damp from a leak can be water damage, condensation is not. No false promise | Feedback taps on "No" for the mould guide |
| 8 | **"Free tool that feels like a trap"** (the case names this risk) | Lost trust kills word of mouth, our second best channel | One CTA, after "Hai risolto?", never in the middle; consent unticked and separate; "No" never triggers a pitch | "No" feedback mentioning ads or insurance; share rate (D3 average 4%) |
| 9 | **DIY liability: someone gets hurt following a guide** | Legal and brand damage | Disclaimer on every guide; "Quando chiamare un professionista" box on electricity, gas, structure, heights; claims checked against primary sources; unverified legal points written as "di solito", no article numbers | Review date on each guide; any reported incident = pull the guide the same day |
| 10 | **Insurance advertising and privacy rules** | IVASS rules on insurance promotion; the Garante fined Verisure €400k and Energia Pulita €300k for bundled consent [web] | Claims match mamainsurance.it word for word (`docs/mamawiki/mama-coverage.md`); sales only on mamainsurance.it; consent separate and logged (wording, time, page) | Quarterly check of every bridge against the live site |
| 11 | **Competition from wikiHow, YouTube, Aranzulla-style sites, forums** | They already rank for some of these keywords | We don't need to beat them everywhere: only on Italian home problems with a cover behind them, with a better answer (short, local rules, a professional box) and a voice they don't have | Position per guide keyword |
| 12 | **We can't see the policy, only the quote click** | The final funnel step sits on Mama's side | Fixed UTM tags; ask Mama to report policies by `utm_medium=mamawiki` each month | Quote to policy rate vs D3's 11% |
| 13 | **Content at scale and quality** | 20 guides won't hold traffic for a year | About 40 new guides in months 1 to 6, picked by D2 volume and season, each with an expert review | Guides published per month vs plan; feedback "No" rate per guide |
| 14 | **Free hosting has limits** | Vercel's free Hobby plan is for non-commercial use, and the free Umami tier caps events (check current terms) | Budget line for Vercel Pro and a paid Umami tier before launch (€1,000 in 8.3) | Monthly event count |
| 15 | **Nat-cat is the hot topic, but Mama doesn't sell it** | Flood and earthquake prep has demand and press interest, but no product | Flood prep is content only: no CTA, no consent. Ready to switch on when Mama launches nat-cat | Nat-cat guide traffic as a signal for Mama's product team |
| 16 | **The case data is synthetic** | Percentages are orders of magnitude, and some groups are tiny (new baby n=5) | We use directions, not decimals, and check key keywords with Google Trends or Keyword Planner before the memo | n/a |

---

## 10. Open decisions and next steps

**Decisions (owner: the user and the squad)**
- **The freemium line:** what policyholders unlock. It decides model A or B, so it decides whether the targets add up.
- The domain (until then `noindex` stays on and nothing ranks).
- Hero photo credits for all 20 guides.

**Next steps**
- At least 5 people outside the squad try the tool on a phone; time the core task (target under 3 minutes).
- Production deploy for the live demo.
- Marketing plan: the monthly cost table (≤ €120k, VAT stated), funnel at month 6 and month 12, 3 KPIs with triggers
  (proposed: tap rate on "Hai risolto?", quote rate per activated user, cost per activated user by channel), 2
  month-1 experiments (proposed: CTA wording after "Sì"; "No" path showing Assistenza casa vs no offer).
- Check before the memo: the "no free tool from Italian direct insurers" claim, the 49% vs 52% fire-cover figure, and
  the D2 volumes of the top guides in Google Trends.

---

## Sources

**Case data (synthetic):** `data/D1 Household survey.xlsx`, `data/D2 Search demand.xlsx`, `data/D3 Funnel
benchmarks.xlsx`, analysed in `docs/Mama Tools - Data analysis report.pdf` (24 Nov 2026). Company deck:
`docs/extracted/mama-company-presentation.md`. Case brief: `docs/Mama Tools_ Building Demand Before It Exists (case).docx`.

**Project files:** `docs/mamawiki/sitemap.md` (guides, D2 volumes, bridges, events), `docs/mamawiki/mama-coverage.md`
(what Mama sells, read on mamainsurance.it 2026-12-02), `docs/competitive-analysis.md` (competitors and public data),
`docs/memos/tool-brainstorm-2026-12-01.md` (13 scored ideas), `docs/mamawiki/research/` (legal and technical checks).

**Public sources [web]**
- ISTAT tenure: https://www.istat.it/comunicato-stampa/abitazioni-occupate/
- ANIA fire cover via Facile.it: https://www.facile.it/assicurazioni/news/polizze-casa-sanita-2025-dati-ania.html
- Nat-cat 7%: https://www.quotidiano.net/economia/catastrofi-assicurato-solo-il-7-3b28a9b3
- ISPRA hazard 2025: https://www.isprambiente.gov.it/it/archivio/notizie-e-novita-normative/notizie-ispra/2025/07/dissesto-idrogeologico
- IVASS trust survey: https://www.dirittobancario.it/wp-content/uploads/sites/default/files/allegati/indagine_ivass_sulle_conoscenze_e_comportamenti_assicurativi_degli_italiani.pdf
- Garante consent fines: https://ntplusdiritto.ilsole24ore.com/art/lead-generation-e-telemarketing-nuova-frontiera-compliance-provvedimento-garante-AIPUJzEB
- UniSalute open section: https://www.quotidianosanita.it/?p=17175
- Credit Karma (Intuit SEC filing 2020): https://www.sec.gov/Archives/edgar/data/896878/000119312520048757/d872929d425.htm
- Google HowTo and FAQ rich results change: https://developers.google.com/search/blog/2023/08/howto-faq-changes
- Mama plans and covers: https://www.mamainsurance.it/it

*Disclaimer: case data is synthetic. Figures marked "assumption" are ours and will be replaced by the marketing plan
and real data.*
