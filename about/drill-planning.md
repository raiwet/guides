# Drill Planning and Targeting Guide

For geologists who have to say where the next hole goes, and why. It starts from nothing.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** aim a hole in 3D with bending, the odds of a grid, chance of success, is it worth it, ranking targets, what a miss should do to your mind, a budget, keeping a claim, is a hole ready, and the words

Live at **[raiwet.ca/guides/drill-planning](https://raiwet.ca/guides/drill-planning/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/drill-planning/index.html` | The page, and the Guide |
| `docs/drill-planning/assets/css/style.css` | This guide's own colours |
| `docs/drill-planning/assets/js/aim.js` | The sums: where holes go and what they hit, odds, money and claims |
| `docs/drill-planning/assets/js/plans.js` | The evidence, layouts, rigs, permits, decisions, checklist, Saskatchewan’s numbers and the words |
| `docs/drill-planning/assets/js/figures.js` | The drawings |
| `docs/drill-planning/assets/js/practice.js` | The kinds of practice problem |
| `docs/drill-planning/assets/js/explorers.js` | What you play with in the lessons |
| `docs/drill-planning/assets/js/lessons.js` | The lessons, in order |
| `docs/drill-planning/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Planes, lines and core angles come from `docs/assets/js/geometry.js`, shared with the Structure Guide, and big numbers are read by `docs/assets/js/amounts.js`.

## Before relying on it

- **It's for learning and first sketches.** Rules here are a summary: read the rule itself, and ask the ministry, before staking, applying or drilling.
- **A real hole won't follow the path drawn.** Survey it.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Permits, distance from water, pads, sumps, sealing holes, core storage:** Mineral Exploration Guidelines for Saskatchewan. The copy on the province's site is from 2012.
- **Work to keep a claim, and what a drilling report needs:** The Mineral Tenure Registry Regulations, tables 2 and 3.
- **Caribou in the Boreal Plain (SK2):** guidelines dated November 2025, phased in to May 31, 2027.
- **Consultation:** First Nation and Métis Consultation Policy Framework, in effect January 1, 2024.
- **The drilling rebate:** Targeted Mineral Exploration Incentive, 25% up to $150,000 ($50,000 for uranium), renewed in the 2026–27 budget.
- **All-in costs in the north:** $434 a metre for 17,481 m in 2022 (Resourceful Geoscience Solutions), and $1.75 million for 2,500 m planned in 2026 (Skyharbour).
- **The four links of a mineral system:** Kreuzer and others, 2008. **Breaking even:** Peel, on pot odds.
- **Grid odds** are counted square by square in `aim.js`. For a circle smaller than the spacing, the tests check them against the exact answer, its area over the square's (Singer and Wickman, 1969).
- **What bends holes:** common practice, and a worked example with 1.8 to 6.5° in 100 m (Ranken Energy).
- How far to step out, how deep to go past, and typical angles are common practice, not rules.

## Keeping it current

- **Rules and money:** all in `plans.js` (`CLAIM`, `REBATE`, `PERMITS`), and in the lessons `permits`, `season`, `cost` and `keep`
- **June 2027:** the caribou guidelines stop being optional on May 31, 2027. Change the words in `season`
- **Each spring, after the budget:** is the drilling rebate still there, and is it the same?

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `drill-planning-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It's about choosing and placing holes.** Choosing a district is in Mineral Systems, and handling core is in Drilling and Core Logging.
- **Its claim rates are also in the Reporting Guide.**
