# Sedimentary Guide

For learning sedimentary rocks, practising them, and looking things up.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** structures to look up (how each forms, way-up, in core, and what it’s mistaken for), identifying a structure, a younging log that finds folds and faults, burrows, a depositional environment finder, sieve results, bedforms, settling, transport, dune height, paleocurrents, weathering index, point counts, zircon ages, permeability, compaction, maturity, subsidence, evaporites, notable places and a glossary
- **Covers:** 100 lessons, from weathering to resources, with five sections on structures and which way was up, with Saskatchewan, the rest of Canada and the world

To name a sandstone or limestone, the [Rock Classifier](https://raiwet.ca/rock-classifier/) does it.

Live at **[raiwet.ca/guides/sedimentary](https://raiwet.ca/guides/sedimentary/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/sedimentary/index.html` | The page, and the Guide |
| `docs/sedimentary/assets/css/style.css` | This guide's own colours |
| `docs/sedimentary/assets/js/structures.js` | The 49 structures: steps, way-up and how far to trust it, core, and what each is mistaken for. Also the sums for identifying one and for the younging log. To add or change one, start here |
| `docs/sedimentary/assets/js/marks.js` | A drawing of each structure, in three steps, and on the surface of the bed. It has the same IDs |
| `docs/sedimentary/assets/js/structure-figures.js` | Those drawings turned over, on end, in core, side by side, as blocks, strained and folded |
| `docs/sedimentary/assets/js/sediments.js` | Burrows, environments and names, and the dozen structures the environment finder asks about |
| `docs/sedimentary/assets/js/grains.js` | The sums: grain sizes, bedforms, burial and evaporites |
| `docs/sedimentary/assets/js/sums.js` | The newer sums: settling, transport, directions, dunes, weathering, point counts, ages, permeability, heat and subsidence |
| `docs/sedimentary/assets/js/facts.js` | Sets of facts for the lessons, and the glossary |
| `docs/sedimentary/assets/js/places.js` | Places in Saskatchewan, Canada and the world, and what each teaches. `docs/assets/js/cases.js`, shared by the guides, turns them into lessons, problems and a tool |
| `docs/sedimentary/assets/js/figures.js` | The drawings |
| `docs/sedimentary/assets/js/practice.js` | The kinds of practice problem |
| `docs/sedimentary/assets/js/explorers.js` | What you play with in the lessons |
| `docs/sedimentary/assets/js/lessons.js` | The lessons, in order |
| `docs/sedimentary/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock and beds are drawn by `docs/assets/js/rocks.js`, shared by the guides here.

## Before relying on it

- **The environment and source tools give a best guess** from a few clues. Real calls need the whole sequence.

## Where it comes from

- **Grain statistics:** Folk and Ward (1957), with their words for sorting. What goes through the finest sieve is taken as silt, down to phi 8.
- **Sand names:** Folk (1980), as in the Rock Classifier. **Limestone:** Dunham (1962).
- **What the bed does:** a simple reading of Southard and Boguchwal (1990), for water 0.25 to 0.4 m deep at 10 °C. Their fields overlap, so the edges here are soft.
- **Burial:** porosity against depth from Sclater and Christie (1980): sand 49% and 0.27 per km, shaly sand 56% and 0.39, shale 63% and 0.51, chalk 70% and 0.71.
- **Evaporites:** 1,000 m of sea water leaves about 0.1 m of calcite, 0.61 of gypsum, 13.3 of salt and 2.99 of potash and magnesium salts. They start when about 50, 15, 10 and 5% of the water is left (LibreTexts, *Sedimentary Geology*, 7.1).
- **Where sand came from:** the idea is Dickinson and Suczek (1979). The four example mixes are this guide's own, set inside their fields. Later work found the method right about two-thirds to three-quarters of the time (Weltje, 2006).
- **Prairie Evaporite:** up to 200 m thick in southern Saskatchewan (Manitoba open file OF83-3), with four potash members in its top 100 m (USGS SIR 2010-5090-CC).
- **Depositional environment:** the clues and how they're weighed are this guide's own judgement, in `sediments.js`.

What the structures and burrows mean is general geology, not from one source.

### Added on 2026-12-25

- **Settling:** Ferguson and Church (2004), with their constants for natural grains (18 and 1.0).
- **Moving grains:** Shields' curve as fitted by Soulsby and Whitehouse (1997), with a flat bed whose roughness is 2.5 grains. How it travels is by the Rouse number.
- **Dunes:** height is 2.9 ± 0.7 times the average set (Leclair and Bridge, 2001). Water is taken as 6 to 10 times the dune's height.
- **Directions:** averaged as arrows, with Rayleigh's test for chance.
- **Weathering:** Nesbitt and Young (1982), with McLennan's (1993) correction for lime.
- **Point counts:** Folk (1980), with wacke over 15% matrix. Pores lost to compaction and cement are Lundegard's way (1992), from 40%.
- **Zircon ages:** the youngest three or more that overlap at 2 sigma, averaged by their errors. The curve is a kernel density with a smallest width of 1/90 of the range.
- **Permeability:** Krumbein and Monk (1943) for fresh sand, changed for porosity by Kozeny and Carman's rule. A first guess only.
- **Reflectance:** Barker and Pawlewicz (1994), for burial. Ranks and oil and gas stages are the usual round limits.
- **Subsidence:** Steckler and Watts (1978), for one layer with no strength in the crust.
- **Athabasca:** the youngest zircons, and ash in the Wolverine Point Formation, are from Rayner and others (Geological Survey of Canada, 2003). Its thickness and area are from GSC Open File 7426.
- **Prairie Evaporite's age:** the Geological Survey of Canada's WEBLEX. **Potash share and Jansen:** Saskatchewan's Form 18-K (2026) and Natural Resources Canada.
- **1929 Grand Banks:** EARTH magazine, and Ruffman and Hann. **Dolomite problem:** Kim, Sun and others (*Science*, 2023).
- **Messinian salt:** Aloisi and others (2024), and Micallef and others (2024). **Fundy tides:** the Canadian Encyclopedia.
- **Sketches, not data:** the lime factory, subsidence curves, estuary shares, the example zircon and direction sets, and the slope of rate against time.

### Structures and younging, added on 2026-12-28

Michael asked for these in this guide, not one of their own.

- **Ripple, dune, wave and storm drawings** aren't by hand: `laid()` in `marks.js` moves the bed along and keeps what later steps don't wear away (the idea is Rubin, 1987). The rest are drawn to show the idea, not to scale.
- **Angle of climb:** its tangent is how fast the bed builds up over how fast the ripples move. **Antidunes:** a surface wave's speed, √(gλ/2π), after Kennedy (1963).
- **The fold** is a similar fold, so any point can be worked back to its bed. The tests check that age, way-up and the cleavage rule agree all the way around it.
- **Checked on 2026-12-28:** pillow tails (U.S. National Park Service), komatiite zones (Pyke and others, 1973, through later reviews), bedding and cleavage (several university pages), Flin Flon's old soil and the Missi Group's age (Manitoba Geological Survey), Burwash's age (Geological Survey of Canada, 2006) and metamorphism (Bulletin 246), and Cloridorme's sole marks, flow to the west and vertical beds (McMaster theses).
- **From general knowledge:** how far to trust each clue (0 to 3), how each looks in core, what it's mistaken for, the limits on stretched pillows, and the other places' ages and sizes.
- **The younging log** drops clues trusted 0, and sets aside a stretch with a total trust under 2 that disagrees with better ones on both sides. A ? takes one off. That weighing is this guide's own.

Most dates, sizes and stories in the lessons and in `places.js` are general geology, not from one source.

### Look up now and then

- Whether BHP's Jansen potash mine has started (expected in 2027), and Saskatchewan's share of the world's potash.
- Whether the dolomite problem is still called solved.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `sedimentary-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **A structure needs all of it:** facts in `structures.js` and three steps in `marks.js`. The tests fail if either's missing. No words in the drawings, since problems show them.
- **`CLEAR` in `practice.js`** lists the structures whose drawings show way-up by themselves. Add one only if it looks clearly different upside down.
- **Kinematic indicators** belong in the Structure Guide, which also has turning beds back to flat.
- **It explains what names mean, and leaves naming a rock to the Rock Classifier.**
