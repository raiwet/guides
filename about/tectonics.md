# Tectonics Guide

For learning how oceans open and close, how mountains form and wear down, and how to read an old belt.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** plate speed at any place, Wilson cycle stages, reading a belt, opening and closing an ocean, stretching, crust thickness and height, shortening, critical taper, foreland basins, exhumation, latitude from magnetism, orogenies, oceans, what was happening at an age, notable places and a glossary
- **Covers:** 67 lessons: plates, the Wilson cycle, supercontinents, how mountains stand up, kinds of orogeny, reading an old orogen, and the orogens of Saskatchewan, Canada and the world

It's one guide because mountains are how the cycle ends. Michael asked for both, and was fine with joining them as long as each was covered in full (2026-12-28).

Live at **[raiwet.ca/guides/tectonics](https://raiwet.ca/guides/tectonics/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/tectonics/index.html` | The page, and the Guide |
| `docs/tectonics/assets/css/style.css` | This guide's own colours |
| `docs/tectonics/assets/js/tectonics.js` | Stages, kinds of orogeny, orogenies, oceans, supercontinents, plates and clues. To add or change one, start here |
| `docs/tectonics/assets/js/sums.js` | The sums: moving plates, stretching, floating, bending, wedges, wearing down |
| `docs/tectonics/assets/js/facts.js` | Sets of facts to flip through (`SETS`), histories in order (`TALES`), and the glossary |
| `docs/tectonics/assets/js/places.js` | Places in Saskatchewan, Canada and the world, for the shared `cases.js` |
| `docs/tectonics/assets/js/figures.js` | The drawings, with the parts of a belt (`PARTS`) and Canada from west to east (`CANADA`) |
| `docs/tectonics/assets/js/practice.js` | The kinds of practice problem |
| `docs/tectonics/assets/js/explorers.js` | What you play with in the lessons |
| `docs/tectonics/assets/js/lessons.js` | The lessons, in order |
| `docs/tectonics/assets/js/app.js` | The tools |

The lessons, practice and tabs are shared, on the main site: `learn.js`, `learn-parts.js` and their styles.

## Before relying on it

- **Dates are rounded, and differ between authors,** often by 10 to 20 million years. Belts also started and ended at different times along their length.
- **The sums are the simple case.** Stretching, height, basins and wedges are good to about a third at best.
- **Wearing down uses a world average.** Real rates vary by over ten times.
- **Read a belt** sorts clues into stages. It doesn't check that they're the same age.

## Where it comes from

Looked up on 2026-12-31, mostly as abstracts and search results, not whole papers:

- **Plate speeds:** [Argus, Gordon and DeMets (2011)](https://doi.org/10.1029/2011GC003751), NNR-MORVEL56, Table 1. Tested against its Table 3, which gives the same motions another way. For India, GPS gives a little less.
- **The Wilson cycle:** Wilson (1966), and [Wilson, Houseman and others (2019)](https://doi.org/10.1144/SP470-2019-58), who credit the name to Burke and Dewey in the 1970s.
- **Supercontinents:** [Nance (2022)](https://doi.org/10.1111/nyas.14849) for when each was whole. Pannotia is debated.
- **The next one:** Davies, Green and Duarte (2018), and their 2018 article for the World Economic Forum, which says Novopangaea is the most likely.
- **Gibraltar:** [Duarte and others (2024)](https://doi.org/10.1130/G51654.1), a model.
- **The torn plate off Vancouver Island:** Shuck and others (2025), *Science Advances*, from Louisiana State University and the U.S. Geological Survey.
- **India and Asia:** Hu and others (2015), 59 ± 1 million years for first contact. Speeds are a sketch through published values (a 2020 paper gives 8 to 9 cm a year about 70 million years ago, up to 18 at about 66, and 16 until 50).
- **Appalachians:** van Staal and others (2006): Taconic 500 to 450, Salinic 445 to 425 (423 or so in later papers), Acadian 421 to 400, Neoacadian 395 to 360. The Acadian is carried to 380 here, since its granites continue.
- **Grenville:** Rivers (2008, 2012 and 2015): Ottawan 1,090 to 1,020, and Rigolet 1,010 to 980. Swanson-Hysell and others (2022) for the Midcontinent Rift's dates.
- **Trans-Hudson:** Corrigan and others (2009) for the ocean, 2,070 to 1,800. The collision (1,840 to 1,800) and the islands joining from 1,880 are as in Geologic Domains, **so change both together.** So are the Arrowsmith and Taltson dates.
- **Cordillera:** Monger (2014): the inner and outer terranes near each other by about 180 million years ago, and the Coast Mountains from 105 to 45. Thrusts: van der Pluijm and others (2006), 72 and 52, and van der Pluijm and Pană (2013), 155 and 149.
- **Arctic:** Ellesmerian in the latest Devonian to earliest Carboniferous, and Eurekan from about 56 to 34.

From memory, and tested against known results: McKenzie's stretching (1978), Stein and Stein's depths (1992), Dahlen's wedge (1984; western Taiwan comes to 2.8°, against 2.9° measured), the bending of an elastic plate, and Ahnert's erosion rate (1970). **Compare them with the papers.**

General knowledge, not one source: most places' dates, sizes and stories, how much each belt was shortened, the terranes, slabs, and which ore goes with which stage. The drawings aren't to scale, except the two columns of crust, the wedge and the foreland basin.

### Look up now and then

- Whether anyone has tested the Gibraltar model, and what else is found off Vancouver Island.


## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `tectonics-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It's about how things fit together.** Folds and faults are in the Structure Guide, magma in Igneous, heat and pressure in Metamorphic, and ore in Deposit and Mineral Systems. Link to them.
- **The Trans-Hudson has one lesson, one history and some places here.** A guide of its own is planned, so go deeper there, not here.
- **A stage or a kind of orogeny** is one entry in `tectonics.js` and one drawing in `figures.js` with the same id. The lessons, problems and tools all use it.
- **A history** in `TALES` is `[name, from, to, words]`, in millions of years ago. `to` is null for a moment, and 0 for now. It becomes `tale_<id>` by itself.
- **An orogeny's ocean** has to have opened before the orogeny began. A test checks.
