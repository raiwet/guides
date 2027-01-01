# UTM and Geodesy Guide

For learning what UTM is, how it was made, and how to use it, then what's underneath: the shape of the earth, datums and heights.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** reading a coordinate, finding a zone, the same point in the next zone, distance and bearing, grid and ground factors, grid north, comparing two coordinates, datum shift, GPS height to sea level, length of a degree, one place on several grids, comparing grids, notable places and a glossary
- **Covers:** 69 lessons: the grid, using it, its history, the earth's shape, datums, heights, and how it compares with the land survey, MGRS, 3TM, 10TM, MTM, Lambert, Web Mercator and mine grids

Michael asked for UTM in the same detail as the land survey (2026-12-28): what it is, how and why it was made and by whom, zones, central meridians, eastings and northings, scale factor, false origins, grid north and datums, then how it differs from the other systems.

Live at **[raiwet.ca/guides/utm-geodesy](https://raiwet.ca/guides/utm-geodesy/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/utm-geodesy/index.html` | The page, and the Guide |
| `docs/utm-geodesy/assets/css/style.css` | This guide's own colours |
| `docs/utm-geodesy/assets/js/geodesy.js` | The sums: UTM on any ellipsoid, MGRS, datums, heights, other grids, reading what's typed, and explaining a mismatch |
| `docs/utm-geodesy/assets/js/canada.js` | The geoid and NAD27 shifts, one value for each degree. Made by `tests/make-geodesy.py`: don't edit it by hand |
| `docs/maps/assets/js/place.js` | The Maps Guide's sums, which this loads for map sheets and distances over the earth. **Changing it changes all three guides** |
| `docs/utm-geodesy/assets/js/facts.js` | Sets of facts to flip through (`SETS`), histories in order (`TALES`), cities, EPSG codes and the glossary |
| `docs/utm-geodesy/assets/js/places.js` | Places in Saskatchewan, Canada and the world, for the shared `cases.js` |
| `docs/utm-geodesy/assets/js/figures.js` | The drawings |
| `docs/utm-geodesy/assets/js/practice.js` | The kinds of practice problem |
| `docs/utm-geodesy/assets/js/explorers.js` | What you play with in the lessons |
| `docs/utm-geodesy/assets/js/lessons.js` | The lessons, in order |
| `docs/utm-geodesy/assets/js/app.js` | The tools |

The lessons, practice and tabs are shared, on the main site: `learn.js`, `learn-parts.js` and their styles.

## Before relying on it

- **Never use it for staking, a boundary or a legal survey.**
- **NAD27 shifts are from a coarse copy of NTv2.** Against the full grid, in Saskatchewan: half are within 0.4 m, 95% within 4.3 m, and the worst was 28 m. The Coordinate Converter is for real work.
- **Geoid heights are from a coarse copy of CGG2013a.** In Saskatchewan, 95% are within 0.4 m, and the worst was 0.9 m. Elsewhere, up to 3.2 m.
- **NAD83 (original) is treated as NAD83(CSRS).** They can differ by up to about a metre.
- **WGS84 is treated as ITRF2020.** They agree within centimetres. Many phones and receivers don't say which they use.
- **MTM's zones** follow the simple 3° pattern, without local exceptions.
- **"Compare two coordinates"** gives clues. Its limits for each cause are the guide's own, and it hasn't been tried on real mismatched data.
- **No surveyor or geodesist has gone over it.**

## Where it comes from

Looked up on 2027-01-01. Several pages were read through a summary, not in full:

- **The origin of UTM:** Buchroithner and Pfahlbusch (2016), *Geodetic grids in authoritative maps*, for UTMREF and the German and Soviet strips. [MapTools' collected U.S. Army papers](https://maptools.com/mgrs_history) for 1945 to 1950, the 85 grids, and why 6°. Hough (1956) for 1947. MapTools' page also gives 1937 in one place, which disagrees with the rest, so it isn't used
- **Canada's history:** Natural Resources Canada, [100 Years of Geodetic Surveys](https://natural-resources.canada.ca/science-data/science-research/geomatics/geodetic-reference-systems/100-years-geodetic-surveys-canada)
- **MGRS on Canada's maps, and the wrong letters:** [Natural Resources Canada](https://natural-resources.canada.ca/maps-tools-publications/maps/topographic-maps/utm-grid-military-grid-reference-system)
- **Epochs by province, NAD83(CSRS) v8 and NATRF2022's timing:** Natural Resources Canada
- **Height datums:** Regina from station 60S051's report. Calgary and Edmonton from Alberta's fact sheet 4. Halifax from Service New Brunswick's slides
- **NAD27 and NAD83:** the U.S. National Geodetic Survey
- **Numbers:** NTv2 and CGG2013a (Open Government Licence - Canada), and EPSG 10415 for NAD83(CSRS) to ITRF2020. The sums are tested against PROJ 9.8 and the mgrs library

General knowledge, not one source, **so check before quoting:** Eratosthenes, al-Biruni, the French expeditions, the Struve Arc and the metre, people's short biographies, Laufenburg, Greenwich, Australia and the other datums abroad, rebound rates, how good each kind of GPS is, when Canada's maps first had the grid, and which datum reports of each age use.

### Look up now and then

- **Early 2027:** whether Canada has moved to NATRF2022, and its new geoid. The lesson `natrf`, `na` and `canada` in `facts.js`, and the page's Guide
- **Saskatchewan's** NAD83(CSRS) epoch and height datum

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `utm-geodesy-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Converting lists is the Coordinate Converter's job,** and compasses are the Maps Guide's. Link to them.
- **A set, a history or something to play with** has to be used in a lesson. A test checks.
