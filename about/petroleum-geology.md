# Petroleum Geology Guide

For learning petroleum geology from the start: how oil and gas form, move and get trapped, and how pools are found, sized and produced. With an eye to well-site work in Saskatchewan.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** oil and gas in place, source rock tests, maturity, seals, fault seal, tilted contacts, permeability averages, water saturation by height, API gravity, oil properties, prospect evaluation, fluid contacts, mud weight, net pay, geosteering, well inflow, gas in place from pressure, decline, netback and payout, real fields and a glossary

It has 79 lessons in 13 sections, since 2026-12-28 (it had 19). Canada and the world are in it.

Live at **[raiwet.ca/guides/petroleum-geology](https://raiwet.ca/guides/petroleum-geology/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/petroleum-geology/index.html` | The page, and the Guide |
| `docs/petroleum-geology/assets/css/style.css` | This guide's own colours |
| `docs/petroleum-geology/assets/js/reservoir.js` | The sums: oil in place, API gravity, pressure, steering, heat, columns and decline |
| `docs/petroleum-geology/assets/js/plays.js` | The facts: traps, log readings, Saskatchewan’s oil, and what the province wants filed |
| `docs/petroleum-geology/assets/js/sums.js` | The newer sums: source rocks, fault seal, tilted contacts, saturation, fluids, inflow, P/Z, risk and money |
| `docs/petroleum-geology/assets/js/facts.js` | Sets to flip through in the lessons, the glossary, and the world's oil (`WORLD`) |
| `docs/petroleum-geology/assets/js/places.js` | Real fields, and spills and quakes. `docs/assets/js/cases.js` does the rest |
| `docs/petroleum-geology/assets/js/questions.js` | Questions for the lessons added in December 2026, by lesson |
| `docs/petroleum-geology/assets/js/figures.js` | The drawings |
| `docs/petroleum-geology/assets/js/practice.js` | The kinds of practice problem |
| `docs/petroleum-geology/assets/js/explorers.js` | What you play with in the lessons |
| `docs/petroleum-geology/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/petroleum-geology/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **The oil-in-place tool gives a rough size, not a reserve.** In Canada, those are worked out by qualified evaluators, by set rules.
- **Read the directive itself** before filing anything.
- **The prospect and netback tools are for learning,** and aren't advice on what to drill or invest in. The prices, costs and chances in the examples are made up.
- **Water saturation by height** uses one typical Leverett J curve, made up to give sensible numbers (`saturation` in `sums.js`). So does relative permeability. Neither is any real rock's.
- **Oil properties** use Standing's formulas, fitted to California oils. They're often 10% off, or more for heavy oil.
- **Fault seal's 15 to 20%** is a rule of thumb, for sand and shale only.
- **P/Z** comes out too big if water's moving in, and Z is only for sweet gas.
- **Drawings that are sketches, not data:** the events chart, fill and spill, the phase shape, biodegradation, dissolved salt, the subcrop section, steam chambers and fracs.

## Where it comes from

- **Filing cuttings, core, tops and logs:** Saskatchewan Directive PNG013, *Well Data Submission Requirements*, June 2026. Looked up December 2026.
- **Proposed changes to it:** the province's consultation page, open December 1, 2026 to January 21, 2027, with changes expected February or March 2027.
- **Saskatchewan's oil in 2025:** the Ministry of Energy and Resources: 25.2 million m³, 51.6% of it heavy, 1,119 oil and gas wells drilled.
- **Helium:** the province, June and October 2026: about 3% of the world's.
- **The layers:** the Geology Guide's, which has its own sources.
- **API gravity:** 141.5 / specific gravity − 131.5, the American Petroleum Institute's own rule, with water at 999.016 kg/m³ at 60 °F.
- **Decline curves:** Arps' equations (1945).
- **Looked up 2026-12-28:** Canada's oil in 2025 (Statistics Canada, CER) and each province's share; the top producers (EIA, and the Energy Institute as reported); reserves (OPEC as reported, with Canada's oil sands from others); Bakken wells and resources (USGS Fact Sheet 2021-3058); land sales, and helium's first offering (Saskatchewan's news releases to December 4, 2026); inactive wells (Provincial Auditor, 2023), the change since, and the 2025 orphan levy (the province); helium plants and lithium (news and company reports, November 2026); Weyburn's stored carbon dioxide (over 41 million tonnes, Pathways Alliance); Hummingbird (AAPG abstract, 1985, and the province); the Viewfield crater; Pembina's area; and Husky's 2016 spill.
- **Bubble point and Bo:** Standing (1947), tested against the usual textbook example. **Z:** Dranchuk and Abou-Kassem (1975), within 2% of CoolProp for methane. **Inflow:** Vogel (1968), worked out by hand.
- **Shale gouge ratio:** Yielding and others (1997). **Tilted contacts:** Hubbert (1953).
- **Written from memory, not compared with the papers:** vitrinite from Tmax (Jarvie and others, 2001), Lopatin's limits, Schmoker's sum, the compaction curves (Sclater and Christie, 1980), sweep in a five-spot, and Swanson's rule.
- **From general knowledge, not checked:** most of the fields' stories, dates and sizes in `places.js`, what's in each Mannville member, how much each drive recovers, limits for steam and mining, and that most Mississippian oils in the southeast match the Lodgepole and not the Bakken.
- **Everything else** (temperatures for oil and gas, kerogen types, typical porosity and permeability, log readings) is standard and rounded, and was written from general knowledge, not looked up one by one.

## Keeping it current

- **After February 2027:** see whether PNG013 and PNG010 have changed, and fix `FILING` in `plays.js` and the lesson "Reporting and filing".
- **Each summer:** the year's production, in `HOME` in `plays.js`, and `WORLD` in `facts.js`. Also the 2025 numbers in the lessons "The Western Canada Basin", "Where the world's oil is" and "Mannville heavy oil".
- **Now and then:** land sales ("Mineral rights and leases"), inactive wells and the orphan levy ("Abandonment and reclamation"), and whether lithium is in commercial production ("Helium, lithium, heat and stored carbon", and "Saskatchewan's oil").

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `petroleum-geology-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its filing rules are also in the Well-Site Guide's `wellsite.js`:** change both. Saskatchewan's PNG013 may change in February or March 2027.
- **It's about the rock and the oil.** Doing the job is in the Well-Site Guide, and so are the stories of how wells were drilled, and blowouts.
- **Seismic and log sums** stay in the Geophysics Guide, and each environment in the Sedimentary Guide.
