# Geomorphology Guide

For learning why land looks the way it does, practising it, and looking things up.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** a landform finder, slopes, slope safety, rivers, grains in water, floods and waves

Live at **[raiwet.ca/guides/geomorphology](https://raiwet.ca/guides/geomorphology/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/geomorphology/index.html` | The page, and the Guide |
| `docs/geomorphology/assets/css/style.css` | This tool's own colours, and the land's |
| `docs/geomorphology/assets/js/land.js` | The numbers and rules for slopes, rivers, floods and waves |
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
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where the numbers come from

- **What it takes to move a grain:** critical shear stress from [USGS SIR 2008-5093, table 7](https://pubs.usgs.gov/sir/2008/5093/table7.html), after Julien (1998). Between the sizes listed, it's a straight line on log scales.
- **How fast grains sink:** Ferguson and Church (2004), for natural quartz sand in water at 20 °C.
- **Rivers:** Manning's formula, with n from the usual tables (Chow, 1959). The channel is a plain box.
- **Slope safety:** the infinite-slope formula, with water flowing along the slope. The strengths are rough middles of textbook ranges. Bearpaw shale's is for a surface that has already slid.
- **The speed that lifts and drops grains:** a simplified reading of Hjulström's chart (1935). Good for the idea, not for design.
- **Waves:** the deep-water formulas. They're taken to break when they're 0.78 as high as the water is deep.
- **Rates in the first lesson:** middling values. Real ones vary by ten times or more.

The heights, rivers and hills in the drawings are made up.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `geomorphology-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.
