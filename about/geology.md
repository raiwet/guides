# Geology Guide

For learning geology from the start, practising it, and looking things up.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** geological time, dating, what's under Saskatchewan, grain sizes, plates, earthquakes and groundwater

Live at **[raiwet.ca/geology-guide](https://raiwet.ca/geology-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours, and the rocks' |
| `docs/assets/js/time.js` | Geological time, what happened when, and how rocks are dated |
| `docs/assets/js/earth.js` | The Earth's layers, plates, earthquakes, grains, places and rocks |
| `docs/assets/js/saskatchewan.js` | The layers under southern Saskatchewan |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where the numbers come from

- **Geological time:** the International Commission on Stratigraphy's chart, 2024/12. The 2026/06 chart changed three ages inside the Triassic and Permian, and none used here. [stratigraphy.org/chart](https://stratigraphy.org/chart)
- **Events:** widely used round numbers. Many are still debated, above all the first life and the first oxygen.
- **Inside the Earth:** depths, pressures and densities from PREM (Dziewonski and Anderson, 1981). Temperatures are middling estimates, and uncertain.
- **Half-lives:** uranium and potassium from Steiger and Jäger (1977). Rubidium-87 is 49.61 billion years (Villa and others, 2015), samarium-147 is 106 billion, rhenium-187 is 41.6 billion, and carbon-14 is 5,700 years.
- **Grain sizes:** Wentworth (1922).
- **How easily water moves:** the middle, on a log scale, of the ranges in Domenico and Schwartz (1990). Real ground varies by thousands of times.
- **Saskatchewan's layers:** the usual order from the Saskatchewan Stratigraphic Correlation Chart, checked against the [charts made with Manitoba](https://www.gov.mb.ca/iem/geo/willistontgi/downloads/tgi_strat_column.pdf) (TGI II). How thick they're drawn is only to fit the names.
- **Potash depths:** [USGS SIR 2010-5090-CC](https://pubs.usgs.gov/sir/2010/5090/cc/sir20105090cc.pdf), and its picture of Belle Plaine, mined at about 1,500 m.
- **The Regina well:** U of R Regina 3-8-17-19 W2, 1979. [Final well report](https://publications.gc.ca/site/eng/9.835840/publication.html) (L.W. Vigrass), and [GRC Transactions 47, 2023](https://publications.mygeoenergynow.org/grc/1034816.pdf) for its heat: about 30 °C per km, and up to 62 °C at the Shield.

The chart of minerals in igneous rock, the temperatures rocks change at, and the beds in each place are simple versions of what's in most textbooks.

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

Lessons done, scores and what you type are kept on the device (localStorage, `geology-guide`), and never sent.
