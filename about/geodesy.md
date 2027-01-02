# Geodesy Guide

For learning how we measure the earth: its size, shape and gravity, where its heights start, how it moves, and how space is used to measure it.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** datum shift, comparing two coordinates, GPS height to sea level, length of a degree, X, Y and Z, the shortest way, horizon and curve, gravity, how fast a place is moving, notable places and a glossary
- **Covers:** 60 lessons: overview, the shape of the earth, gravity, datums, heights, an earth that moves, measuring from space, and the bigger picture

Michael asked for geodesy beside UTM, and had meant them to be separate (2027-01-01). He said that when he started looking into it, "there was so much stuff I had never considered before", so this leans toward the surprising parts: tides in solid ground, water that flows away from the earth's centre, the length of a day, and clocks.

Live at **[raiwet.ca/guides/geodesy](https://raiwet.ca/guides/geodesy/)**.

## Where it stops

- **UTM and other grids** are the UTM Guide's. **Gravity surveys** are Geophysics'. **Why plates move** is Tectonics'

## Files

| File | What it is |
| --- | --- |
| `docs/geodesy/index.html` | The page, and the Guide |
| `docs/geodesy/assets/css/style.css` | This guide's own colours |
| `docs/geodesy/assets/js/earth.js` | The sums that only this guide uses: gravity, anomalies, the horizon, plate motion, clocks in orbit, distance from the middle of the earth, tunnels, and the pole's path |
| `docs/geodesy/assets/js/facts.js` | Sets of facts to flip through (`SETS`), histories in order (`TALES`), and the glossary |
| `docs/geodesy/assets/js/places.js` | Real places, for the shared `cases.js` |
| `docs/geodesy/assets/js/figures.js` | This guide's own drawings |
| `docs/geodesy/assets/js/practice.js` | The kinds of practice problem |
| `docs/geodesy/assets/js/explorers.js` | What you play with in the lessons |
| `docs/geodesy/assets/js/lessons.js` | The lessons, in order |
| `docs/geodesy/assets/js/app.js` | The tools. Most of them come from `coordinate-tools.js` |
| `docs/assets/js/geodesy.js` | The sums, shared by both guides: UTM on any ellipsoid, MGRS, datums, heights, other grids, reading what's typed, and explaining a mismatch. Also cities and EPSG codes |
| `docs/assets/js/canada.js` | The geoid and NAD27 shifts, one value for each degree, shared. Made by `tests/make-geodesy.py`: don't edit it by hand |
| `docs/assets/js/geodesy-figures.js` | The drawings both guides use |
| `docs/assets/js/coordinate-tools.js` | The tools that read, check and convert coordinates. Each guide shows the ones it needs, and the pages they send you to |
| `docs/assets/js/split.js` | Brings over lessons done and scores from the old UTM and Geodesy Guide, once |
| `docs/maps/assets/js/place.js` | The Maps Guide's sums, for map sheets and distances over the earth. **Changing it changes these guides too** |

The lessons, practice and tabs are shared, on the main site: `learn.js`, `learn-parts.js` and their styles.

## Before relying on it

- **Never use it for staking, a boundary or a legal survey.**
- **NAD27 shifts are from a coarse copy of NTv2.** Against the full grid, in Saskatchewan: half are within 0.4 m, 95% within 4.3 m, and the worst was 28 m. The Coordinate Converter is for real work.
- **Geoid heights are from a coarse copy of CGG2013a.** In Saskatchewan, 95% are within 0.4 m, and the worst was 0.9 m. Elsewhere, up to 3.2 m.
- **NAD83 (original) is treated as NAD83(CSRS).** They can differ by up to about a metre.
- **WGS84 is treated as ITRF2020.** They agree within centimetres. Many phones and receivers don't say which they use.
- **"Compare two coordinates"** gives clues. Its limits for each cause are the guide's own, and it hasn't been tried on real mismatched data.
- **Plate motion** treats each plate as rigid, and you pick the plate. Near a plate's edge, or where land is still rising after the ice, real ground moves differently.
- **Gravity** is the smooth earth's (GRS80). The anomalies are the simple kind, with no terrain correction, and use height above sea level.
- **The horizon** allows for usual bending of light. Over cold water or snow it can be far off.
- **The pole's path, tides and the twin satellites** are drawn from simple patterns, not from data.
- **No surveyor or geodesist has gone over it.**

## Where it comes from

Looked up on 2027-01-01. Several pages were read through a summary, not in full:

- **Canada's history:** Natural Resources Canada, [100 Years of Geodetic Surveys](https://natural-resources.canada.ca/science-data/science-research/geomatics/geodetic-reference-systems/100-years-geodetic-surveys-canada)
- **Epochs by province, NAD83(CSRS) v8 and NATRF2022's timing:** Natural Resources Canada. Version 0 came out in February 2026, the full one is planned for early 2027, and provinces are expected to follow by about 2030
- **Height datums:** Regina from station 60S051's report. Calgary and Edmonton from Alberta's fact sheet 4. Halifax from Service New Brunswick's slides
- **NAD27 and NAD83:** the U.S. National Geodetic Survey
- **Numbers:** NTv2 and CGG2013a (Open Government Licence - Canada), and EPSG 10415 for NAD83(CSRS) to ITRF2020. The sums are tested against PROJ 9.8 and the mgrs library
- **Greenwich's 102 m:** Malys and others (2015)
- **How good ITRF2020 is:** Altamimi and others (2023), about 5 mm, and half a millimetre a year
- **Leap seconds:** euronews, on the vote of October 15, 2026: none after May 20, 2027. There have been 27 since 1972, the last at the end of 2016
- **Ocean loading, 1 to 2 cm on the east coast:** NOAA
- **Gravity satellites:** GRACE-FO since 2018, and GRACE-C planned for December 2028
- **The UN's resolution on geodesy:** February 26, 2015

General knowledge, not one source, **so check before quoting:** how plates turn (ITRF2014's values, Altamimi and others, 2017), GRS80's gravity, sizes of tides, Algonquin to Penticton in 1967, Japan's 2011 shift, Mexico City, Everest and the other peaks, sea level, the length of a day, the pole's path, Harrison, Schiehallion, slow slip, Eratosthenes, al-Biruni, the French expeditions, the Struve Arc and the metre, people's short biographies, Laufenburg, Australia and the other datums abroad, rebound rates, and how good each kind of GPS is.

### Look up now and then

- **Early 2027:** whether Canada has moved to NATRF2022, and its new geoid. The lesson `natrf`, `na` and `canada` in `facts.js`, and the page's Guide
- **After May 20, 2027:** that leap seconds really stopped
- **Late 2028:** whether GRACE-C launched
- **Saskatchewan's** NAD83(CSRS) epoch and height datum

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `geodesy-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

This and the UTM Guide were one guide until 2027-01-01, which saved as `utm-geodesy-guide`. `split.js` brings that over, and leaves the old copy alone. **A lesson that moved kept its ID, so don't rename one.** The old address, `docs/utm-geodesy/`, is a small page that points to both. Keep it, and its `sw.js`, which clears the old guide from devices that installed it.

## When changing it

- **Converting lists is the Coordinate Converter's job.** Link to it.
- **A set, a history or something to play with** has to be used in a lesson. A test checks.
- **After changing a shared file,** run the tests for `utm`, `geodesy`, `maps` and `land-survey`.
