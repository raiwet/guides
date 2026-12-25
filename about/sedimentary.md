# Sedimentary Guide

For learning sedimentary rocks, practising them, and looking things up.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** marks and burrows to look up, a place finder, sieve results, ripples and dunes, burial and drying seas

To name a sandstone or limestone, the [Rock Classifier](https://raiwet.ca/rock-classifier/) does it.

Live at **[raiwet.ca/guides/sedimentary](https://raiwet.ca/guides/sedimentary/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/sedimentary/index.html` | The page, and the Guide |
| `docs/sedimentary/assets/css/style.css` | This guide's own colours |
| `docs/sedimentary/assets/js/sediments.js` | The marks, burrows, places and names. To add or change one, start here |
| `docs/sedimentary/assets/js/grains.js` | The sums: grain sizes, bedforms, burial and evaporites |
| `docs/sedimentary/assets/js/figures.js` | The drawings |
| `docs/sedimentary/assets/js/practice.js` | The kinds of practice problem |
| `docs/sedimentary/assets/js/explorers.js` | What you play with in the lessons |
| `docs/sedimentary/assets/js/lessons.js` | The lessons, in order |
| `docs/sedimentary/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock and beds are drawn by `docs/assets/js/rocks.js`, shared by the guides here.

## Where it comes from

- **Grain statistics:** Folk and Ward (1957), with their words for sorting. What goes through the finest sieve is taken as silt, down to phi 8.
- **Sand names:** Folk (1980), as in the Rock Classifier. **Limestone:** Dunham (1962).
- **What the bed does:** a simple reading of Southard and Boguchwal (1990), for water 0.25 to 0.4 m deep at 10 °C. Their fields overlap, so the edges here are soft.
- **Burial:** porosity against depth from Sclater and Christie (1980): sand 49% and 0.27 per km, shaly sand 56% and 0.39, shale 63% and 0.51, chalk 70% and 0.71.
- **Evaporites:** 1,000 m of sea water leaves about 0.1 m of calcite, 0.61 of gypsum, 13.3 of salt and 2.99 of potash and magnesium salts. They start when about 50, 15, 10 and 5% of the water is left (LibreTexts, *Sedimentary Geology*, 7.1).
- **Where sand came from:** the idea is Dickinson and Suczek (1979). The four example mixes are this guide's own, set inside their fields. Later work found the method right about two-thirds to three-quarters of the time (Weltje, 2006).
- **Prairie Evaporite:** up to 200 m thick in southern Saskatchewan (Manitoba open file OF83-3), with four potash members in its top 100 m (USGS SIR 2010-5090-CC).
- **Depositional environment** The clues and how they're weighed are this guide's own judgement, in `sediments.js`.

What the marks and burrows mean is general geology, not from one source.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `sedimentary-guide`), and never sent.
