# Petroleum Geology Guide

For learning petroleum geology from the start, with an eye to well-site work in Saskatchewan.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** oil and gas in place, API gravity, mud weight and pressure, steering a horizontal, how hot the source got, how much a seal can hold, and decline

Live at **[raiwet.ca/guides/petroleum-geology](https://raiwet.ca/guides/petroleum-geology/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/petroleum-geology/index.html` | The page, and the Guide |
| `docs/petroleum-geology/assets/css/style.css` | This guide's own colours |
| `docs/petroleum-geology/assets/js/reservoir.js` | The sums: oil in place, API gravity, pressure, steering, heat, columns and decline |
| `docs/petroleum-geology/assets/js/plays.js` | The facts: traps, log readings, Saskatchewan’s oil, and what the province wants filed |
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

## Where it comes from

- **Filing cuttings, core, tops and logs:** Saskatchewan Directive PNG013, *Well Data Submission Requirements*, June 2026. Looked up December 2026.
- **Proposed changes to it:** the province's consultation page, open December 1, 2026 to January 21, 2027, with changes expected February or March 2027.
- **Saskatchewan's oil in 2025:** the Ministry of Energy and Resources: 25.2 million m³, 51.6% of it heavy, 1,119 oil and gas wells drilled.
- **Helium:** the province, June and October 2026: about 3% of the world's.
- **The layers:** the Geology Guide's, which has its own sources.
- **API gravity:** 141.5 / specific gravity − 131.5, the American Petroleum Institute's own rule, with water at 999.016 kg/m³ at 60 °F.
- **Decline curves:** Arps' equations (1945).
- **Everything else** (temperatures for oil and gas, kerogen types, typical porosity and permeability, log readings) is standard and rounded, and was written from general knowledge, not looked up one by one.

## Keeping it current

- **After February 2027:** see whether PNG013 and PNG010 have changed, and fix `FILING` in `plays.js` and the lesson "Writing it up".
- **Each summer:** the year's production, in `HOME` in `plays.js`.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `petroleum-geology-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its filing rules are also in the Well-Site Guide's `wellsite.js`:** change both. Saskatchewan's PNG013 may change in February or March 2027.
- **It's about the rock and the oil.** Doing the job is in the Well-Site Guide.
