# Trans-Hudson Guide

For learning how northern Saskatchewan was put together, about 1.8 billion years ago: the old continents, the ocean between them, its islands, how they joined, and what's left.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** domains, what was happening at an age, interpreting an age, detrital zircon sources, depth and thermal gradient, ore deposits, the steps, notable places and a glossary
- **Covers:** 50 lessons, from the first split to the prairies' basement, with Manitoba, the Dakotas, Quebec, Baffin Island and the Himalayas to compare

Live at **[raiwet.ca/guides/trans-hudson](https://raiwet.ca/guides/trans-hudson/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/trans-hudson/index.html` | The page, and the Guide |
| `docs/trans-hudson/assets/css/style.css` | This guide's own colours |
| `docs/trans-hudson/assets/js/hudson.js` | Steps, domains, what ages mean, sand sources, temperatures and pressures, and ore. To add or change one, start here |
| `docs/trans-hudson/assets/js/shapes.js` | The map's outlines |
| `docs/trans-hudson/assets/js/facts.js` | Sets of facts to flip through (`SETS`), histories in order (`TALES`), and the glossary |
| `docs/trans-hudson/assets/js/places.js` | Places in Saskatchewan, Canada and the world, for the shared `cases.js` |
| `docs/trans-hudson/assets/js/figures.js` | The drawings: maps, steps, cross-section, charts |
| `docs/trans-hudson/assets/js/practice.js` | The kinds of practice problem |
| `docs/trans-hudson/assets/js/explorers.js` | What you play with in the lessons |
| `docs/trans-hudson/assets/js/lessons.js` | The lessons, in order |
| `docs/trans-hudson/assets/js/app.js` | The tools |

The lessons, practice and tabs are shared, on the main site: `learn.js`, `learn-parts.js` and their styles.

## Before relying on it

- **A date's number is good, and its meaning less so.** "Interpreting an age" uses this guide's own list, from published ranges.
- **The step drawings show one common reading,** and aren't to scale. Which way some sea floor sank, and where the main join is, are argued over. The lesson "Open questions" lists what is.
- **The map is simplified** to about 2 or 3 km. For a claim or a report, use the province's.
- **Detrital zircon sources can't split sources of the same age,** such as the Superior and older Hearne.

## Where it comes from

Looked up on 2026-12-31, mostly as abstracts and search results, not whole papers:

- **The whole story:** Corrigan and others (2007, 2009): the ocean opened about 2,070 to 1,920 and closed by 1,800.
- **Domains, their ages and the collision's dates:** as in Geologic Domains (the geology repo), from the Saskatchewan Geological Survey, **so change both together.**
- **Flin Flon:** Lucas and others (1996), Stern and others (1999).
- **Deep crust:** Lithoprobe's papers (2005): Hajnal, White, Németh and others. The Moho is at 40 to 45 km, and the Sask Craton is over 100,000 km².
- **The conductor:** Jones and others (1997, 2005).
- **Gold:** a 2026 paper on Porky Lake. It gathers the dates for Fisher (1,764 ± 6 and 1,756 ± 8), Santoy (1,754 ± 2) and Seabee (1,769 ± 7), and argues that Porky's first gold is older.
- **Thompson:** Manitoba Geological Survey Open File OF2019-2, and Couëslan and Pattison (2012).
- **Eclogite in Quebec:** Weller and St-Onge (2017): about 25 kilobars, 735 °C, 1,831 million years.
- **Himalayas:** St-Onge, Searle and Wodicka (2006). **Baffin's crust:** Gilligan and others (2016).
- **Behind the front:** Peterson and others (2002, 2015).
- **Wyoming:** Kilian and others (2016), about 1,720. Others have it earlier.

General knowledge, not one source, **so check before quoting:** most places' stories, temperatures and pressures for the Saskatchewan domains, deposit sizes, sand percentages, the fold phases' shapes, and which finds came first. `Hudson.depth` takes 2,800 kg/m³.

### Look up now and then

- Seabee's and McIlvenna Bay's news, and anything else in `ORES`
- New dates for Porky Lake's gold

## The outlines

`shapes.js` is made from `docs/domains/assets/js/shapes.js` in the geology repo. Each outline (`shield`, `buried` and `athabasca` ones) is thinned with the Douglas–Peucker method at 0.025°, keeping holes (after a `;`), then sorted largest first, so small ones are drawn on top. Contains information licensed under the Government of Saskatchewan Standard Unrestricted Use Data Licence (Version 2.0). That has to stay in the file, the Guide and the Domains tool.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `trans-hudson-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It's about this one belt.** How oceans and mountains work in general is in the Tectonics Guide. Each domain in full is in Geologic Domains. Ore in full is in Deposit and Mineral Systems. Link to them.
- **In a lesson's question, write the right answer first.** The end of `lessons.js` moves it, so it isn't always first on the page.
- **A step** is one entry in `STEPS` and one drawing in `figures.js` with the same id. Steps have to follow on with no gap. A test checks.
- **A domain** needs the same id as in Geologic Domains, since the tool links to it.
- **A set or a history** has to be used in a lesson. A test checks that too.
