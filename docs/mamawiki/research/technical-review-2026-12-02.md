# Technical and regulatory review (2026-12-02)

By the data-researcher agent. Read-only fact check of 8 IT guides. Mostly secondary sources; primary texts (Normattiva
DPR 74, ARERA, UNI) did not load. Mama bridge claims were already checked against `../mama-coverage.md`.

## Sources
- DPR 74/2013 cadence: https://energia.regione.emilia-romagna.it/criter/allegati/scadenze-e-controllo-di-efficienza-energetica.pdf
- Normattiva DPR 74 (art. 1 only loaded): https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.repubblica:decreto:2013-04-16;74
- MASE draft DPR (Avvenire, 17 Dec 2025): https://www.avvenire.it/economia/mase-sulle-caldaie-nessun-passo-indietro-su-sicurezza-ed-efficienza_102238
- Bosch reset: https://www.bosch-homecomfort.com/it/it/residenziale/informazioni/lo-sapevi-che/consigli-e-manutenzione/come-resettare-la-caldaia/
- Boiler pressure by brand: https://www.altroconsumo.it/casa-energia/caldaie-condensazione/consigli/malfunzionamenti-caldaia
- Gas leak, distributor numbers: https://luce-gas.it/guida/consumatori/fuga-gas-chi-chiamare
- Autolettura: https://selectra.net/energia/guida/contatore/gas/autolettura
- Bosch washer filter: https://www.bosch-home.com/it/assistenza/servizio-assistenza/pulizia-del-filtro-della-lavatrice
- Bleach and drain cleaners: https://www.bag.admin.ch/it/la-candeggina, https://www.altroconsumo.it/casa-energia/pulizie/disgorganti-come-scegliere
- Water leak test: https://luce-gas.it/acqua/segnalare-fuga-perdita-acqua
- RC door classes (secondary): https://www.idealista.it/news/node/441505

## Caldaia in blocco: fix before launch
- Lever parallel = open: correct. 1 to 1.5 bar cold, never over 2: correct (brands vary: Vaillant 1 to 2, Ariston 0.6
  to 1.5, Baxi 1.5 to 2; many lock out below ~0.8). Keep "see the manual".
- **Wrong:** "Se il fornello non funziona... chiama il pronto intervento". No smell = empty GPL, closed meter valve or
  supply cut. Replace: "Il fornello non si accende e non senti odore di gas? Controlla la bombola se hai il GPL e il rubinetto del contatore. Poi chiama il tuo fornitore."
- **Inconsistent reset rule** (summary "max two", step "once"). No source for "two"; Bosch: if it doesn't restart,
  call a pro. Replace: "Premi il reset una volta. Se non riparte, aspetta un minuto e riprova una volta sola. Poi chiama un tecnico." Align the summary.
- Refill: "Apri il rubinetto piano. Chiudilo appena la lancetta arriva a 1,2 bar."
- Frequent refills: "Devi ricaricare ogni poche settimane? C'è una perdita o un guasto al vaso. Chiama un tecnico."
- proBox: "Chiama il pronto intervento del distributore. È gratuito e attivo 24 ore su 24. Il numero è in bolletta. Oppure chiama il 115 o il 112, da fuori casa."
  (Italgas 800 900 999, Unareti 800 131 000, Ireti 800 010 020, Toscana Energia 800 900 202: secondary, verify.)
- Missing: CO warning (headache, dizziness, soot, yellow flame → open, leave, 112; CO alarm EN 50291); check power and
  thermostat batteries first; GPL cylinder; frozen condensate pipe in winter (warm gently, no boiling water); never
  bypass safety devices; how to find the error code (Vaillant F.xx, Baxi E xx, Ariston 1 01).
- Pro box list: gas smell, CO, block returns, pressure drifts, water leak, soot or yellow flame, unknown code.

## Revisione caldaia
- Annual maintenance per manual: correct. Efficiency check gas 10 to 100 kW every 4 years: correct (liquid/solid fuel
  2 years; ≥ 100 kW gas 2 years). Deadline depends on fuel and power.
- Regional catasti: CURIT (Lombardia), CRITER (Emilia-Romagna, "Bollino Calore Pulito"), SIERT (Toscana).
- Missing: **the tenant is the responsabile** of an individual system (DPR 74 art. 6, verify). Line: "Se vivi in affitto, la caldaia è sotto la tua responsabilità. Anche se è del proprietario."
- Fines: D.Lgs. 192/2005 art. 15, ~€500 to €3,000 from memory: verify before citing.
- 2026: MASE draft DPR (Dec 2025) would move 70 to 100 kW gas to 2 years. Not confirmed as adopted: check Gazzetta.
- Add: ask for the rapporto di controllo tipo 1; ask if the technician uploads to the regional catasto; new tenants ask
  for libretto and last rapporto at handover.

## Autolettura gas: small edits
- Black digits before the comma, window on the bill, send to the supplier: correct. Add "Non al distributore."
- Display: "Sul display premi il tasto verde. Scrivi solo le cifre prima del punto."
- Smart meter: "Il contatore è smart? Di solito si legge da solo. Guarda se la bolletta indica 'lettura reale'."
- ARERA read frequencies: sources disagree, don't cite until checked on arera.it.
- Add: shared locked cabinet (ask the amministratore); broken seal or blank display = don't open.

## Allarme e porta blindata: soften and add
- RC1 to RC6 (EN 1627) correct; the class covers the whole door set. "La classe RC vale per la porta intera: anta, telaio e serratura."
- "RC2 minimum for flats" is not a norm. Replace: "La RC2 è una scelta comune per un appartamento. Al piano terra o in zone esposte molti consigliano la RC3."
- Cylinder: "Il cilindro deve avere la sigla EN 1303. Meglio se è antitrapano e antiestrazione."
- Add: many "blindate" have no RC certificate (ask for it); tenants need landlord consent to change the door; no key
  left inside or hidden outside; alarm battery and siren test (CEI 79-3, not verified).

## Lavatrice non scarica: add steps
- Unplug, filter door low front, towels and basin, anticlockwise: correct ("di solito"; check manual).
- Add: "Prima svuota il tubicino di emergenza, se c'è. Poi svita il filtro piano."
- Hose height: "Il tubo di scarico deve stare alto, di solito tra 60 e 100 cm. Controlla anche il pozzetto a muro."
- Add: impeller doesn't turn by hand = pump blocked, call service; some pumps aren't removable; screw the filter back
  fully; check the error code; don't tilt the machine.

## Lavandino intasato: add warning + proBox
- Hot not boiling, plunger with overflow covered, siphon: correct. Add "Controlla la guarnizione quando lo rimonti."
- **Critical:** never plunge after a chemical cleaner (splash-back). Gloves and glasses for the siphon.
- "I prodotti chimici possono rovinare tubi vecchi e sifoni. Provali per ultimi." / "Non mischiare mai due prodotti. Usa guanti e occhiali."
- No metal wire in PVC. Grease: hot water with detergent.
- Add proBox: water rising from other drains, sewage smell, several fixtures blocked, chemical already in the pipe.

## Trovare una perdita: edit the test
- "Se è ferma, probabilmente non perde" is risky: small leaks need hours. "Controlla anche la rotellina piccola del contatore. Se gira, c'è una perdita. Se è ferma, ripeti il test di notte."
- Meter location: "Nei condomini il contatore può stare in cantina o nell'armadio comune. Chiedi all'amministratore."
- Dye test: wait 15 minutes (luce-gas.it; EPA says 10).
- Add: heating circuit losing pressure = leak (link boiler guide); only touch the panel if it's dry; check the bill
  for spikes and ask the water company about leak allowances.
- Note: if the meter turns with everything closed the leak is after the meter (your side). Leaks before the meter
  are the water company's.

## Macchia d'acqua sul soffitto: add warnings
- Electrics: "Acqua vicino a luci o prese? Stacca la corrente dal quadro, con le mani asciutte. Se il quadro è bagnato, non toccarlo. Esci e chiama il 112."
- Add: bulging ceiling can collapse (don't stand under it, don't pierce it); keep people and pets out; ventilate
  (mould within days); don't use the ceiling light or fan; tenants tell the landlord; roof or terrace leaks go to the
  condominium.
- Insurer notice within 3 days (art. 1913 c.c.): verify on Normattiva before adding.

## Open checks
1. DPR 74/2013 status and the MASE draft (Gazzetta, mase.gov.it).
2. ARERA autolettura rules.
3. DPR 74 art. 6 (responsabile) and D.Lgs. 192/2005 art. 15 (fines).
4. No cost ranges in any guide: add one only with a named source.
