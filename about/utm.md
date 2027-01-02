# UTM Guide

For learning what UTM is, how it was made, how to use it, and how it compares with other grids.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** reading a coordinate, finding a zone, the same point in the next zone, distance and bearing, bearing and distance to a new point, area from corners, grid and ground factors, grid north, comparing two coordinates, one place on several grids, comparing grids, notable places and a glossary
- **Covers:** 48 lessons: the grid, using it, its history, and how it compares with the land survey, MGRS, 3TM, 10TM, MTM, Lambert, Web Mercator and mine grids

Michael asked for UTM in the same detail as the land survey (2026-12-28): what it is, how and why it was made and by whom, zones, central meridians, eastings and northings, scale factor, false origins, grid north and datums, then how it differs from the other systems. It was joined to geodesy at first. He'd meant them to be separate (2027-01-01).

Live at **[raiwet.ca/guides/utm](https://raiwet.ca/guides/utm/)**.

## Where it stops

- **Datums, heights and the shape of the earth** are the Geodesy Guide's. This has just enough to know why a coordinate needs its datum

## Files

| File | What it is |
| --- | --- |
| `docs/utm/index.html` | The page, and the Guide |
| `docs/utm/assets/css/style.css` | This guide's own colours |
| `docs/utm/assets/js/facts.js` | Sets of facts to flip through (`SETS`), histories in order (`TALES`), and the glossary |
| `docs/utm/assets/js/places.js` | Real places, for the shared `cases.js` |
| `docs/utm/assets/js/figures.js` | This guide's own drawings |
| `docs/utm/assets/js/practice.js` | The kinds of practice problem |
| `docs/utm/assets/js/explorers.js` | What you play with in the lessons |
| `docs/utm/assets/js/lessons.js` | The lessons, in order |
| `docs/utm/assets/js/app.js` | The tools. Most of them come from `coordinate-tools.js` |
| `docs/assets/js/geodesy.js` | The sums, shared by both guides: UTM on any ellipsoid, MGRS, datums, heights, other grids, reading what's typed, and explaining a mismatch. Also cities and EPSG codes |
| `docs/assets/js/canada.js` | The geoid and NAD27 shifts, one value for each degree, shared. Made by `tests/make-geodesy.py`: don't edit it by hand |
| `docs/assets/js/geodesy-figures.js` | The drawings both guides use |
| `docs/assets/js/coordinate-tools.js` | The tools that read, check and convert coordinates. Each guide shows the ones it needs, and the pages they send you to |
| `docs/assets/js/split.js` | Brings over lessons done and scores from the old UTM and Geodesy Guide, once |
| `docs/maps/assets/js/place.js` | The Maps Guide's sums, for map sheets and distances over the earth. **Changing it changes these guides too** |

The lessons, practice and tabs are shared, on the main site: `learn.js`, `learn-parts.js` and their styles.

## Before relying on it

- **Never use it for staking, a boundary or a legal survey.**
- **Areas from corners** use straight sides on the grid, in one zone, and one scale factor taken at the middle. They're no good for a legal area.
- **NAD27 shifts are from a coarse copy of NTv2.** Against the full grid, in Saskatchewan: half are within 0.4 m, 95% within 4.3 m, and the worst was 28 m. The Coordinate Converter is for real work.
- **NAD83 (original) is treated as NAD83(CSRS).** They can differ by up to about a metre.
- **MTM's zones** follow the simple 3° pattern, without local exceptions.
- **"Compare two coordinates"** gives clues. Its limits for each cause are the guide's own, and it hasn't been tried on real mismatched data.
- **No surveyor or geodesist has gone over it.**

## Where it comes from

Looked up on 2027-01-01. Several pages were read through a summary, not in full:

- **The origin of UTM:** Buchroithner and Pfahlbusch (2016), *Geodetic grids in authoritative maps*, for UTMREF and the German and Soviet strips. [MapTools' collected U.S. Army papers](https://maptools.com/mgrs_history) for 1945 to 1950, the 85 grids, and why 6°. Hough (1956) for 1947. MapTools' page also gives 1937 in one place, which disagrees with the rest, so it isn't used
- **MGRS on Canada's maps, and the wrong letters:** [Natural Resources Canada](https://natural-resources.canada.ca/maps-tools-publications/maps/topographic-maps/utm-grid-military-grid-reference-system)
- **Numbers:** NTv2 and CGG2013a (Open Government Licence - Canada), and EPSG 10415 for NAD83(CSRS) to ITRF2020. The sums are tested against PROJ 9.8 and the mgrs library

General knowledge, not one source, **so check before quoting:** people's short biographies, when Canada's maps first had the grid, which datum reports of each age use, and the exceptions around Norway and Svalbard.

### Look up now and then

- **Early 2027:** whether Canada has moved to NATRF2022, and what its UTM will be called

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `utm-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

This and the Geodesy Guide were one guide until 2027-01-01, which saved as `utm-geodesy-guide`. `split.js` brings that over, and leaves the old copy alone. **A lesson that moved kept its ID, so don't rename one.** The old address, `docs/utm-geodesy/`, is a small page that points to both. Keep it, and its `sw.js`, which clears the old guide from devices that installed it.

## When changing it

- **Converting lists is the Coordinate Converter's job,** and compasses are the Maps Guide's. Link to them.
- **A set, a history or something to play with** has to be used in a lesson. A test checks.
- **After changing a shared file,** run the tests for `utm`, `geodesy`, `maps` and `land-survey`.
