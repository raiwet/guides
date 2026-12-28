# Resource Estimation Guide

For geologists who drill deposits, log them, or have to judge the number that comes out. It starts from nothing.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** tonnes and metal, composites, capping, crowded holes, a variogram, kriging a block, drill spacing, cut-offs, grade and tonnage, a model against the mill, ten questions for a report, and the words

Live at **[raiwet.ca/guides/resource-estimation](https://raiwet.ca/guides/resource-estimation/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/resource-estimation/index.html` | The page, and the Guide |
| `docs/resource-estimation/assets/css/style.css` | This guide's own colours |
| `docs/resource-estimation/assets/js/estimate.js` | The sums, and the made-up gold deposit that the lessons drill, estimate and dig a pit in |
| `docs/resource-estimation/assets/js/resources.js` | The categories, methods, checks, review questions and words |
| `docs/resource-estimation/assets/js/figures.js` | The drawings |
| `docs/resource-estimation/assets/js/practice.js` | The kinds of practice problem |
| `docs/resource-estimation/assets/js/explorers.js` | What you play with in the lessons |
| `docs/resource-estimation/assets/js/lessons.js` | The lessons, in order |
| `docs/resource-estimation/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Big numbers are read by `docs/assets/js/amounts.js`, shared by the guides here.

## Before relying on it

- **It can't make a resource.** That takes 3D work, geology and a qualified person.
- **The kriging is on a flat map with one spherical variogram,** drill spacing uses a common yardstick, and the grade-tonnage curve assumes a lognormal spread.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Resources and reserves:** CIM Definition Standards, May 10, 2014, which NI 43-101 points to.
- **How to do it:** CIM Estimation of Mineral Resources and Mineral Reserves Best Practice Guidelines, November 29, 2019.
- **What reports get wrong:** the Canadian Securities Administrators' review of 86 reports, June 5, 2020.
- **The new rules:** the CSA's proposal of June 12, 2025, and CIM's request for comments of October 30, 2026.
- **Sensitivity tables and pits:** Pressacco and others, CIM Journal, 2026, from CIM's own summary.
- **Kriging, inverse distance, declustering and variograms:** Isaaks and Srivastava, An Introduction to Applied Geostatistics, 1989. The tests repeat its seven-sample example: 592.7 with a variance of 8.96 by kriging, and 594.0 by inverse distance.
- **When to cap:** Parrish's decile rule, 1997. **Pits:** Lerchs and Grossmann's method for a section, 1965.
- **The 15% yardstick for classes:** Parker and Dohm, 2014, and others. It's custom, not a rule.
- **The deposit in the lessons is made up.** Its grades come from a formula and a fixed list of random numbers, so they never change. Costs in the pit are made up as well.

## Keeping it current

- **NI 43-101:** its replacement was proposed in 2025, with no start date as of December 2026. When it comes, change `resources.js` (`TERMS`, `CHECKED`), the lessons `rules` and `report`, and the `rules` and `report` problems (adding inferred to the rest). The Mining Finance Guide has it too.
- **CIM's definitions:** a new version was out for comment until January 4, 2027. "Scoping study" replaces PEA.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `resource-estimation-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its lessons drill a made-up gold deposit** whose real grades are known everywhere (in `estimate.js`). Every drawing comes from it: change the deposit, not the drawings, then check that the words still fit.
- **When it's expanded, add more on 3D geological models:** wireframes, implicit modelling, faults and checking them. Michael asked for this.
