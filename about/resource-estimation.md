# Resource Estimation Guide

For geologists who drill deposits, log them, or have to judge the number that comes out. It starts from nothing.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** 27 of them. For shapes: volume from sections, a wireframe check, a surface from holes, fault offset, and vein width. For samples: two data sets side by side, composites, log-probability, contacts, capping and declustering. For models: variograms, kriging, cross-validation, swath plots, cut-offs, grade and tonnage, and drill spacing. Then reconciliation, two estimates compared, a report review, density-weighted grades, bedded and brine tonnages, notable places and a glossary

Live at **[raiwet.ca/guides/resource-estimation](https://raiwet.ca/guides/resource-estimation/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/resource-estimation/index.html` | The page, and the Guide |
| `docs/resource-estimation/assets/css/style.css` | This guide's own colours |
| `docs/resource-estimation/assets/js/estimate.js` | The sums, and the made-up gold deposit that the lessons drill, estimate and dig a pit in |
| `docs/resource-estimation/assets/js/solid.js` | The sums for shapes: implicit surfaces, sections, wireframes, faults, veins and contacts. Also simulation, cross-validation, the slope of regression, stopes, and brine and bed tonnages |
| `docs/resource-estimation/assets/js/resources.js` | The categories, methods, checks, review questions and words |
| `docs/resource-estimation/assets/js/facts.js` | Sets of facts to flip through in the lessons |
| `docs/resource-estimation/assets/js/places.js` | Real estimates in Saskatchewan, Canada and the world. `docs/assets/js/cases.js`, shared by the guides, does the rest |
| `docs/resource-estimation/assets/js/figures.js` | The drawings |
| `docs/resource-estimation/assets/js/practice.js` | The kinds of practice problem for the first 32 lessons |
| `docs/resource-estimation/assets/js/questions.js` | One kind of problem for each lesson added on 2027-01-01 |
| `docs/resource-estimation/assets/js/explorers.js` | What you play with in the lessons |
| `docs/resource-estimation/assets/js/models.js` | More of the same: 3D models, and most of the lessons added on 2027-01-01 |
| `docs/resource-estimation/assets/js/lessons.js` | The lessons, in order |
| `docs/resource-estimation/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Big numbers are read by `docs/assets/js/amounts.js`, shared by the guides here.

## Before relying on it

- **It can't make a resource.** That takes 3D work, geology and a qualified person.
- **The kriging is on a flat map with one spherical variogram,** drill spacing uses a common yardstick, and the grade-tonnage curve assumes a lognormal spread.
- **The 3D modelling is real, in two dimensions.** The lessons fit a radial basis function with a straight-line kernel to a section. Commercial software does it in 3D, with more choices, and its shapes will differ.
- **Surface from holes** knows nothing about faults. **Fault offset** assumes vertical holes on a square section, and movement straight up or down the fault. **Wireframe check** doesn't look for triangles that cut through each other.
- **Simulation in the lessons** is along a line, on plain grades. Real work uses normal scores, in 3D.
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
- **Cigar Lake:** Cameco's technical report for December 31, 2023 (drill spacing, composites, density, and its table of production against the model).
- **Potash:** Nutrien's filing for 2017: measured within 1.6 km of a hole or working, 2.08 t/m³, and 31% taken out overall. Milestone: Western Potash's technical report.
- **Arrow, McIlvenna Bay, Star and Orion South, Duperow brine:** the companies' releases and reports. The Duperow figures are from Arizona Lithium, 2023.
- **Phoenix, Brucejack, Madsen, Bre-X:** company releases, The Northern Miner, and Strathcona's audit of Busang.
- **Sishen:** a published comparison of explicit and implicit models of the same mine.
- **Krige and Matheron:** histories of geostatistics. **Slope of regression being overused:** Kentwell, SRK.
- **From general knowledge, and not looked up:** Oil sands, Witwatersrand, Walker Lake, Salar de Atacama and Broken Hill in `places.js`, the software names, and the rules of thumb in the lessons.
- **The tests work out by hand** the volume of a cube, a pyramid and a cone, a layer moved along a fault and recovered, veins, density, and that 200 simulated versions average out to the kriged answer.
- **The deposit in the lessons is made up.** Its grades come from a formula and a fixed list of random numbers, so they never change. Costs in the pit are made up as well.

## Keeping it current

- **NI 43-101:** its replacement was proposed in 2025, with no start date as of December 2026. When it comes, change `resources.js` (`TERMS`, `CHECKED`), the lessons `rules` and `report`, and the `rules` and `report` problems (adding inferred to the rest). The Mining Finance Guide has it too.
- **JORC:** the 2012 edition was still in use in October 2026, with a revised one expected.
- **CIM's lithium brine guidelines:** two drafts were out for comment, to replace the 2012 ones. See the lesson `brine`.
- **Real estimates change.** Each in `places.js` has a year, or says which estimate it was. McIlvenna Bay and Madsen have new owners and will have new numbers.
- **CIM's definitions:** a new version was out for comment until January 4, 2027. "Scoping study" replaces PEA.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `resource-estimation-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its lessons drill a made-up gold deposit** whose real grades are known everywhere (in `estimate.js`). Every drawing comes from it: change the deposit, not the drawings, then check that the words still fit.
- **Michael asked for more on 3D geological models.** They have two sections of their own, and the made-up dipping layer and fold they use are in `solid.js`.
