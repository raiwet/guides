# Western Canada Sedimentary Basin Guide

For learning the basin as a whole: why it's there, what's in it, and how its layers, gaps, heat and water fit together across four provinces.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** under a town, what was happening when, look up a layer, names across borders, what's in the basin, time missing, predict a top, how much is gone, pressure and water level, what kind of brine, lithium from a well, carbon dioxide storage, what a layer could be used for, notable places and a glossary
- **Covers:** 63 lessons: overview, the floor, the platform, the foreland, erosion and ice, salt, heat and water, resources and storage, working with it, and the bigger picture

Michael asked for this (2027-01-01). He hasn't said what he most wants from it.

Live at **[raiwet.ca/guides/western-basin](https://raiwet.ca/guides/western-basin/)**.

## Where it stops

- **How oil pools form, and Saskatchewan's plays** are the Petroleum Geology Guide's. **Picking tops and steering** are Well-Site's. **Sequences** in the Devonian, Bakken, Mannville and Viking are Sequence Stratigraphy's. **Depositional environments and structures** are Sedimentary's. **Mountain belts** are Tectonics', and **the basement under Saskatchewan** is Trans-Hudson's
- **Every layer, by area,** is in the Stratigraphy reference (the `geology` repo). This guide has only the main ones, and its ages match that reference

## Files

| File | What it is |
| --- | --- |
| `docs/western-basin/index.html` | The page, and the Guide |
| `docs/western-basin/assets/css/style.css` | This guide's own colours |
| `docs/western-basin/assets/js/basin.js` | The basin itself. `LAYERS` (ages by stage, from the shared `time.js`), `SAME` (names lined up across borders), `TOWNS`, `SLICE`, `SCENES` (the maps through time), and the sums |
| `docs/western-basin/assets/js/facts.js` | Parts of the basin on the map (`SPOTS`), sets of facts to flip through (`SETS`), histories in order (`TALES`), what comes out of it (`RESOURCES`), and the glossary |
| `docs/western-basin/assets/js/places.js` | Real places, for the shared `cases.js` |
| `docs/western-basin/assets/js/figures.js` | The drawings |
| `docs/western-basin/assets/js/practice.js` | The kinds of practice problem |
| `docs/western-basin/assets/js/explorers.js` | What you play with in the lessons |
| `docs/western-basin/assets/js/lessons.js` | The lessons, in order |
| `docs/western-basin/assets/js/app.js` | The tools |

The lessons, practice and tabs are shared, on the main site: `learn.js`, `learn-parts.js` and their styles.

## Before relying on it

- **The maps through time are sketches** drawn for this guide, after the Atlas's story and general knowledge. So are "Sand and mud through time" (`wedges`), the sinking curves for Calgary and Regina, and how deep water moves
- **The slice:** the floor's depths are the towns' published ones. The base of the foreland is approximate, and not from a source
- **Layers under each town** are a simple list for the area. They haven't been checked against a well at each town
- **Names across borders** are about the same age. They aren't official correlations
- **Carbon dioxide's density** is from the Peng and Robinson equation, written from memory and compared with published values. It's up to about 10% low
- **Vitrinite:** the method is the usual one (Dow, 1977), from memory. Estimates are often off by hundreds of metres
- **Chloride and bromide limits,** and the cut-offs in "What could a layer be used for?", are the guide's own, from common practice
- **The plate-bending drawing** treats the plate as unbroken and even. Tectonics has the fuller tool
- **Nobody else has gone over it,** and the tools haven't been tried on real wells or analyses

## Where it comes from

Looked up on 2027-01-01. Most were read through a summary or a search result, not in full:

- **Shape, thickness, shortening and erosion:** the [Geological Atlas of the Western Canada Sedimentary Basin](https://ags.aer.ca/node/133) (1994), chapters [1](https://ags.aer.ca/node/144) and [3](https://ags.aer.ca/node/147). It ends the platform at about 158 million years ago. This guide uses 160
- **Depths and temperatures under 25 towns:** [Majorowicz and Grasby (2021)](https://www.mdpi.com/1996-1073/14/3/706), Table A1. Its full table has more towns
- **Area, wells, and shares of Canada's oil:** the Canadian Association of Petroleum Producers, April 2026
- **Oil in 2025, and the Montney:** the Canada Energy Regulator, June and September 2026
- **Potash, helium:** the Government of Saskatchewan, 2025 and 2026
- **Lithium:** Prairie Lithium's news, November 2026
- **Geothermal:** Natural Resources Canada and DEEP. The University of Regina well: Vigrass (1979)
- **Carbon storage:** the Government of Alberta (Quest), and the Petroleum Technology Research Centre (Aquistore)
- **Peace River earthquakes:** Verdon and others (2026), and the University of Alberta
- **Patience Lake's flood:** Gendzwill and Martin (1996)
- **Deep water:** abstracts of Bachu (1995 and 1999), Connolly and others (1990), and others on meltwater in the Williston Basin

General knowledge, not one source, **so check before quoting:** most places' stories, when each source rock was cooked, thicknesses of potash beds and groups, rates of build-up, impacts and kimberlites, where the McMurray's sand came from, salt collapse at Hummingbird, lithium grades, and dates in the history.

### Look up now and then

- **Early 2027:** whether Prairie Lithium has sold lithium, and DEEP has started building
- **Each June:** the year's oil and gas (the Canada Energy Regulator), in `facts.js` (`RESOURCES`) and the lessons `matters`, `triassic` and `oilsands`
- **Each spring:** Saskatchewan's potash and helium
- **Quest's** total
- **When the time chart changes:** the layers' ages follow `time.js` by themselves. Numbers written in the lessons don't

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `western-basin-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Keep layers' ages the same as the Stratigraphy reference.** A test checks that each layer is in its own phase, and that no town's list is out of order
- **Something to play with** has to be used in a lesson. A test checks
