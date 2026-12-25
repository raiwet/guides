# Igneous Guide

For learning igneous rocks, practising them, and doing the sums.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** rocks to look up, mantle melting, cooling, crystals leaving, mixing, zircon heat and olivine

To name a rock, the [Rock Classifier](https://raiwet.ca/rock-classifier/) does it. This is about what the name means.

Live at **[raiwet.ca/guides/igneous](https://raiwet.ca/guides/igneous/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/igneous/index.html` | The page, and the Guide |
| `docs/igneous/assets/css/style.css` | This guide's own colours |
| `docs/igneous/assets/js/igneous.js` | The rocks, textures, shapes, volcanoes and settings. To add or change one, start here |
| `docs/igneous/assets/js/magma.js` | The sums: melting, freezing, trace elements, zircon and olivine |
| `docs/igneous/assets/js/figures.js` | The drawings |
| `docs/igneous/assets/js/practice.js` | The kinds of practice problem |
| `docs/igneous/assets/js/explorers.js` | What you play with in the lessons |
| `docs/igneous/assets/js/lessons.js` | The lessons, in order |
| `docs/igneous/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock and beds are drawn by `docs/assets/js/rocks.js`, shared by the guides here.

## Where it comes from

- **Dry mantle melting:** the solidus of Hirschmann (2000), 1120.7 + 132.9P − 5.104P², with P in gigapascals. Mantle rising without losing heat is taken to cool 18 °C for each gigapascal, and 10% more of it to melt for each. Both are middling values.
- **Diopside and anorthite:** Bowen (1915): 1392 and 1553 °C, meeting at 1274 °C and 42% anorthite. The curves between are drawn through points read off his diagram, good to about 10 °C.
- **Plagioclase:** worked out from the heats of melting of albite and anorthite (64.3 and 133.0 kJ/mol), with ideal mixing. It gives Bowen's 1913 numbers: 60% anorthite starts to freeze at 1475 °C.
- **Fractional crystallization:** Rayleigh's formula. Crystals staying: batch crystallization. How much each mineral likes each element varies a lot, so the tool takes what you type.
- **Zircon thermometry:** Watson and Harrison (1983) and Boehnke and others (2013), with 497,644 ppm of zirconium in zircon.
- **Olivine and magma:** iron and magnesium share between olivine and melt with a ratio of 0.30 (Roeder and Emslie, 1970).
- **Cooling:** `docs/assets/js/heat.js`, shared with the Metamorphic Guide. Plain conduction, with heat spreading at 1 mm² a second.
- **Names:** the IUGS triangle, with its fields simplified. The [Rock Classifier](https://raiwet.ca/rock-classifier/) has all of it.
- **How runny:** round numbers from the middle of published ranges, which cover a hundred times or more.
- **Saskatchewan:** the Wathaman Batholith's size and age (900 km, 1,865 to 1,850 million years) are from the Canadian Journal of Earth Sciences (1984) and MacHattie's Memorial University thesis (2001). Fort à la Corne's age is about 100 million years.

What each rock looks like and where it forms are general geology, not from one source.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `igneous-guide`), and never sent.
