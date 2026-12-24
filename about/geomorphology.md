# Geomorphology Guide

For learning why land looks the way it does, practising it, and looking things up.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** a landform finder, slopes, slope safety, rivers, grains in water, floods and waves

Live at **[raiwet.ca/geomorphology-guide](https://raiwet.ca/geomorphology-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours, and the land's |
| `docs/assets/js/land.js` | The numbers and rules for slopes, rivers, floods and waves |
| `docs/assets/js/landforms.js` | The landforms: what made each, how to spot it, and one nearby |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where the numbers come from

- **What it takes to move a grain:** critical shear stress from [USGS SIR 2008-5093, table 7](https://pubs.usgs.gov/sir/2008/5093/table7.html), after Julien (1998). Between the sizes listed, it's a straight line on log scales.
- **How fast grains sink:** Ferguson and Church (2004), for natural quartz sand in water at 20 °C.
- **Rivers:** Manning's formula, with n from the usual tables (Chow, 1959). The channel is a plain box.
- **Slope safety:** the infinite-slope formula, with water flowing along the slope. The strengths are rough middles of textbook ranges. Bearpaw shale's is for a surface that has already slid.
- **The speed that lifts and drops grains:** a simplified reading of Hjulström's chart (1935). Good for the idea, not for design.
- **Waves:** the deep-water formulas. They're taken to break when they're 0.78 as high as the water is deep.
- **Rates in the first lesson:** middling values. Real ones vary by ten times or more.

The heights, rivers and hills in the drawings are made up.

## Tests

The tests check that it opens without errors, can be installed, works offline, opens its Guide, and does its job. They run on GitHub after every push.

To run them on your own computer (needs Node):

```
cd tests
git clone https://github.com/raiwet/raiwet.github.io .site
npm ci
npx playwright install chromium
npx playwright test
```

## Shared files

It also loads files shared by all the tools from the main site (raiwet.github.io), by
dated release. This one uses **2026-12-23**:

- `/projects/assets/css/2026-12-23/`: `tool.css` (the base look), `popup.css` (the Guide pop-up), `learn.css` and `learn-parts.css` (lessons, practice, tools and drawings) and `scroll.css` (scroll bars)
- `/projects/assets/js/2026-12-23/`: `look.js`, `remember.js`, `pin.js`, `guide.js`, `popup.js`, `learn.js`, `learn-parts.js`, `install.js` and `store.js`

To move it to a newer release, change `2026-12-23` in `docs/index.html` and `docs/sw.js`, and check
the tool still looks and works right. Details are in the main site's `docs/projects/assets/README.md`.

Lessons done, scores and what you type are kept on the device (localStorage, `geomorphology-guide`), and never sent.
