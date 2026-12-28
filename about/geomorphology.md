# Geomorphology Guide

For learning why land looks the way it does, practising it, and looking things up.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** a landform finder, slopes, slope safety, rivers, grains in water, flood chances, waves, soil loss, storm peak flow, floods from a record, meander size, glacial lake floods, longshore drift, glacier flow, exposure age, scarp age, change between two surveys, real places and a glossary

It has 73 lessons in 11 sections, since 2026-12-28 (it had 20). Canada and the world are in it.

Live at **[raiwet.ca/guides/geomorphology](https://raiwet.ca/guides/geomorphology/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/geomorphology/index.html` | The page, and the Guide |
| `docs/geomorphology/assets/css/style.css` | This tool's own colours, and the land's |
| `docs/geomorphology/assets/js/land.js` | The numbers and rules for slopes, rivers, floods and waves |
| `docs/geomorphology/assets/js/sums.js` | The newer sums: soil loss, runoff, bends, floods, beaches, glaciers, exposure and scarp ages |
| `docs/geomorphology/assets/js/facts.js` | Sets to flip through in the lessons, and the glossary |
| `docs/geomorphology/assets/js/places.js` | Real places in Saskatchewan, Canada and the world. `docs/assets/js/cases.js` does the rest |
| `docs/geomorphology/assets/js/landforms.js` | The landforms: what made each, how to spot it, and one nearby |
| `docs/geomorphology/assets/js/figures.js` | The drawings |
| `docs/geomorphology/assets/js/practice.js` | The kinds of practice problem |
| `docs/geomorphology/assets/js/explorers.js` | What you play with in the lessons |
| `docs/geomorphology/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/geomorphology/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **The slope, river and flood tools are for learning.** If a slope is moving or cracking, stay off it and call a geotechnical engineer.
- **Flood frequency from a record** fits one curve (Gumbel, by the mean and spread). Short records, changed rivers and ice jams can make it very wrong. It doesn't use log-Pearson III, which many agencies do.
- **Soil loss, longshore drift and glacial lake floods** are fits to measurements from other places. They can be off by several times.
- **Exposure age** is an estimate for places above about 50° north or south. It uses one production rate, scaled for air pressure only, and leaves out muons, snow and changes in the Earth's field. Use a full calculator for real samples.
- **Scarp age** is only as good as the creep rate typed in. The rate varies by ten times between places.
- **Ice-age dates** are rounded calendar years, and still being refined.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where the numbers come from

- **What it takes to move a grain:** critical shear stress from [USGS SIR 2008-5093, table 7](https://pubs.usgs.gov/sir/2008/5093/table7.html), after Julien (1998). Between the sizes listed, it's a straight line on log scales.
- **How fast grains sink:** Ferguson and Church (2004), for natural quartz sand in water at 20 °C.
- **Rivers:** Manning's formula, with n from the usual tables (Chow, 1959). The channel is a plain box.
- **Slope safety:** the infinite-slope formula, with water flowing along the slope. The strengths are rough middles of textbook ranges. Bearpaw shale's is for a surface that has already slid.
- **The speed that lifts and drops grains:** a simplified reading of Hjulström's chart (1935). Good for the idea, not for design.
- **Waves:** the deep-water formulas. They're taken to break when they're 0.78 as high as the water is deep.
- **Soil loss:** the slope factors of the Revised Universal Soil Loss Equation (Renard and others, 1997), as in [RUSLEFAC](https://sustainabletechnologies.ca/app/uploads/2015/02/RUSLEFAC.pdf), for moderate rilling. The soil and cover numbers are typical ones.
- **Storm runoff:** the rational method, and Kirpich (1940) for the time to arrive.
- **Bends:** Williams (1986). Flow from bend length: Dury (1965).
- **Floods from ice-dammed lakes:** [Walder and Costa (1996)](https://pubs.usgs.gov/publication/70018929): 46 V^0.66 by tunnel and 1,100 V^0.44 otherwise.
- **Rain that sets off debris flows:** Caine (1980).
- **Beaches:** Dean's equilibrium profile, Bruun (1962), and the CERC formula with K = 0.39 for significant wave height.
- **Glaciers:** Glen's flow law with n = 3 and A = 2.4 × 10⁻²⁴ Pa⁻³ s⁻¹, for ice at its melting point.
- **Dune activity:** Lancaster's mobility index (1988).
- **Exposure dating:** half-life 1.387 million years, and about 4.0 atoms a gram a year at sea level (Borchers and others, 2016).
- **Scarps:** the diffusion solution of Hanks and others (1984).
- **Rebound:** simple floating, with a crust of 2.75 t/m³ and a mantle of 3.3.
- **Glacial Lake Regina and the Souris spillway:** [Kehew and Lord](https://serc.carleton.edu/37572), and [a 2003 study of its bedforms](https://gsa.confex.com/gsa/2003AM/webprogram/Paper59456.html).
- **Great Sand Hills:** [Wolfe and others (2001)](https://sfu.ca/physics/huntley/91abstract.html). **Dirt Hills:** Christiansen and Sauer. **Crater Lake:** the provincial marker, after Christiansen (1971).
- **Quill Lakes:** [Water Security Agency, 2016](https://wsask.ca/wp-content/uploads/2025/05/Chapter-1-Pages-1-to-7.pdf). **11th Street, Saskatoon:** the City's monitoring reports.
- **Chilcotin River, 2024:** the B.C. government. **Tracy Arm, 2025:** [USGS](https://www.usgs.gov/programs/landslide-hazards/science/2025-tracy-arm-landslide-generated-tsunami), and Shugar and others (2026).
- **Rates in the first lesson:** middling values. Real ones vary by ten times or more.

The heights, rivers and hills in the drawings are made up.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `geomorphology-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It lists its practice problems in the order of its lessons** (one line in `app.js`). Copy that for a guide with many kinds.
