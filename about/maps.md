# Maps and GIS Guide

For anyone who reads maps at work, makes them, or wants to. It starts from nothing, and it leans toward geology and Saskatchewan.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** scale, latitude and longitude to UTM (with the map sheet and grid factors), distance and bearing, compass declination, where an LSD sits in its township, area, lining up a scanned map, picture and raster sizes, splitting numbers into classes, how exact a coordinate is, what kind of coordinates you've been given, and the words

Live at **[raiwet.ca/guides/maps](https://raiwet.ca/guides/maps/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/maps/index.html` | The page, and the Guide |
| `docs/maps/assets/css/style.css` | This guide's own colours |
| `docs/maps/assets/js/place.js` | The sums, which the Land Survey, UTM and Geodesy Guides load too: UTM, distance, map sheets, townships, area, lining up scans, slope and shade, filling in between, and classes |
| `docs/maps/assets/js/magnet.js` | The World Magnetic Model for 2025 to 2030, and what it says about any place |
| `docs/maps/assets/js/atlas.js` | Datums, projections, codes, file types, free data, satellites, checks and words |
| `docs/maps/assets/js/figures.js` | The drawings |
| `docs/maps/assets/js/practice.js` | The kinds of practice problem |
| `docs/maps/assets/js/explorers.js` | What you play with in the lessons |
| `docs/maps/assets/js/lessons.js` | The lessons, in order |
| `docs/maps/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. 

## Before relying on it

- **Never use it for staking or a legal survey.**

## Where it comes from

- **Datums in Canada, and NATRF2022:** Natural Resources Canada, *Canadian Spatial Reference System modernization* (federal move planned for early 2027, and provinces by about 2030; 1 to 2 m of change).
- **UTM:** Krüger's series, tested against PROJ. **Distances:** Vincenty's formula, tested against PROJ.
- **NAD27 to NAD83 in Saskatchewan:** Natural Resources Canada's NTv2 grid. In Regina, UTM numbers go up 223 m north and down 40 m east; across the province it's about 220 m north and 30 to 60 m east. The Coordinate Converter does it.
- **Magnetic north:** World Magnetic Model 2025, by NOAA and the British Geological Survey. It's public domain. Tested against the pygeomag library.
- **Townships:** the Dominion Land Survey's third system: road allowances of one chain (20.12 m) between every section going west, and every second one going north.
- **Map sheets:** the National Topographic System.
- **Elevation:** Natural Resources Canada's HRDEM Mosaic and MRDEM. **Satellites:** ESA, NASA and the USGS.
- **Open data:** Government of Saskatchewan's GeoHub and GeoAtlas.
- **How good a phone's GPS is, file types, and map design** are general knowledge, kept to what's widely agreed.

## Keeping it current

- **Compass:** the model runs out at the end of 2029. NOAA puts out the next one in December 2029: put its numbers in `magnet.js`
- **Datums:** `DATUMS` and `CODES` in `atlas.js`, and the lesson `datums`, once Canada moves to NATRF2022 (planned for early 2027)
- **QGIS:** the lesson `qgis` says which version. As of December 2026, the long-term one is 3.44, and the 4 series takes over on 2027-03-26 (qgis.org's road map)
- **Satellites and free data:** `SKY` and `DATA` in `atlas.js`

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `maps-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **The UTM Guide goes deeper** on UTM, and **the Geodesy Guide** on datums and heights. Both load `place.js` too, for map sheets and distances, so run their tests after changing that
- **The compass is good to the end of 2029** (`magnet.js`, the World Magnetic Model), then needs the next model's numbers.
- **Turning lists of LSDs into coordinates stays in the Coordinate Converter.**
- **Look up which QGIS is the long-term one** on qgis.org's road map before changing the lesson. Its blog posts have been out of date.
