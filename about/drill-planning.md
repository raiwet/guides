# Drill Planning and Targeting Guide

For geologists who have to say where the next hole goes, and why. It starts from nothing.

- **Learn:** 79 short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** 28 of them: hole planner, landing accuracy, dip from one hole, plane from three holes, down the plunge, fans, fences, line spacing, grid detection, chance of success, expected value, comparing explanations, whether a survey’s worth it, staged programs, portfolios, ranking, updating after a miss, forecast scorecard, budget, comparing quotes, schedule, assay budget, ground disturbed, program tracker, claim upkeep, readiness, notable places, and the glossary

Live at **[raiwet.ca/guides/drill-planning](https://raiwet.ca/guides/drill-planning/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/drill-planning/index.html` | The page, and the Guide |
| `docs/drill-planning/assets/css/style.css` | This guide's own colours |
| `docs/drill-planning/assets/js/aim.js` | The sums: where holes go and what they hit, odds, money and claims |
| `docs/drill-planning/assets/js/plans.js` | The evidence, layouts, rigs, permits, decisions, checklist, Saskatchewan’s numbers and the words |
| `docs/drill-planning/assets/js/facts.js` | Short sets of facts to flip through in the lessons (`SETS`), with permits across Canada in `provinces` |
| `docs/drill-planning/assets/js/places.js` | The 18 real programs: Saskatchewan, Canada, then the world |
| `docs/drill-planning/assets/js/figures.js` | The drawings |
| `docs/drill-planning/assets/js/practice.js` | The first 31 lessons’ kinds of practice problem |
| `docs/drill-planning/assets/js/questions.js` | The kinds for the 48 lessons added on 2027-01-01 |
| `docs/drill-planning/assets/js/explorers.js` | What you play with in the lessons |
| `docs/drill-planning/assets/js/lessons.js` | The lessons, in order |
| `docs/drill-planning/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Planes, lines and core angles come from `docs/assets/js/geometry.js`, shared with the Structure Guide, big numbers are read by `docs/assets/js/amounts.js`, and the real places work through `docs/assets/js/cases.js`.

## Before relying on it

- **It's for learning and first sketches.** Rules here are a summary: read the rule itself, and ask the ministry, before staking, applying or drilling.
- **A real hole won’t follow the path drawn.** Survey it.
- **It never says how thick ice must be,** on purpose. Somebody qualified designs that.
- **The new tools haven’t been tried on a real program.** Their sums are tested by hand, against the 3D ones, or by simulation.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Permits, distance from water, pads, sumps, sealing holes, core storage:** Mineral Exploration Guidelines for Saskatchewan. The newest found is from 2016 (BMP 009, 010 and 011). Uranium is grouted where it’s over 1% for more than 1 m, and over 5 metre-percent. Drilling on ice needs over 2 m of water, counting the ice, and the upper 30 m of bedrock grouted.
- **Work to keep a claim, and what a drilling report needs:** The Mineral Tenure Registry Regulations, tables 2 and 3.
- **Caribou in the Boreal Plain (SK2):** guidelines dated November 2025, phased in to May 31, 2027.
- **Consultation:** First Nation and Métis Consultation Policy Framework, in effect January 1, 2024.
- **The drilling rebate:** Targeted Mineral Exploration Incentive, 25% up to $150,000 ($50,000 for uranium), renewed in the 2026–27 budget with $3.5 million. Logging, and ground and borehole geophysics, have counted since 2025.
- **All-in costs in the north:** $434 a metre for 17,481 m in 2022 (Resourceful Geoscience Solutions), and $1.75 million for 2,500 m planned in 2026 (Skyharbour).
- **The four links of a mineral system:** Kreuzer and others, 2008. **Breaking even:** Peel, on pot odds.
- **Grid odds** are counted square by square in `aim.js`. For a circle smaller than the spacing, the tests check them against the exact answer, its area over the square's (Singer and Wickman, 1969).
- **What bends holes:** common practice, and a worked example with 1.8 to 6.5° in 100 m (Ranken Energy).
- **Permits elsewhere:** BC’s timelines since April 2026 (40, 90 or 140 days), Ontario’s 150 kg limit, its 35 and 55 days, and its exemptions from September 1, 2026, and Quebec’s ATI since May 6, 2024. Yukon, Manitoba and the other territories are general knowledge.
- **Programs looked up:** Triple R, Gryphon, Hurricane, LP Fault, Red Lake’s High Grade Zone, Nova, Resolution and Aguas Teñidas East, from company releases, the province’s deposit index, and mining news. The other ten are general knowledge.
- **Crossing a long target with lines:** Buffon’s needle. **Forecast scores:** Brier, 1950. **Working hypotheses:** Chamberlin, 1890. From memory.
- **General knowledge, not looked up:** how each kind of deposit gets drilled, usual sizes and spacings, metres a day, contract terms, survey and alignment errors, biases, and how far borehole EM reaches.
- How far to step out, how deep to go past, and typical angles are common practice, not rules.

## Keeping it current

- **Rules and money:** all in `plans.js` (`CLAIM`, `REBATE`, `PERMITS`), and in the lessons `permits`, `season`, `cost` and `keep`
- **June 2027:** the caribou guidelines stop being optional on May 31, 2027. Change the words in `season`
- **Each December:** permits across Canada (`provinces` in `facts.js`), and whether Saskatchewan’s guidelines are newer than 2016
- **Each spring, after the budget:** is the drilling rebate still there, and is it the same?

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `drill-planning-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It's about choosing and placing holes.** Choosing a district is in Mineral Systems, and handling core is in Drilling and Core Logging.
- **Its claim rates are also in the Reporting Guide.**
- **Turning one kind of north into another** has tools in the UTM and Geodesy, and Maps and GIS, Guides. Link to those.
- **Deposit lessons here are about drilling them.** How they form stays in the Deposit Guide.
