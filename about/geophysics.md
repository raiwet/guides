# Geophysics Guide

For learning geophysics from the start, practising it, and doing the same sums for real work.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** which survey to use, depth from an anomaly, rock properties, seismic, well logs, and lag

Live at **[raiwet.ca/geophysics-guide](https://raiwet.ca/geophysics-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own styles, and the colours of rocks and log curves |
| `docs/assets/js/properties.js` | The reference numbers: rocks, log readings, surveys and targets |
| `docs/assets/js/physics.js` | The maths |
| `docs/assets/js/figures.js` | The drawings, with the made-up magnetic map and logs |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js` and `learn.css`, on the main site.

## Where the numbers come from

- **Log readings of minerals:** Schlumberger's tables (halite 2.03, sylvite 1.86, anhydrite 2.98), sonic from Crain's Petrophysical Handbook, photoelectric factors from the Kansas Geological Survey, gamma ranges from the AAPG Wiki. Sylvite (500 API) and carnallite (about 200 to 220 API, 1.57, neutron 65) follow Alger and Crider's values, as used by the Saskatchewan Geological Survey (2009). Shale, coal, and the neutron shifts for sandstone (-4) and dolomite (+4) are typical values.
- **Rock properties:** ranges put together from Telford and others, tables from the Colorado School of Mines (by way of UBC), and USGS SIR 2010-5070-C. They're wide on purpose.
- **The magnetic field over Saskatchewan** (73.8 degrees and 55,800 nT at Regina, 79.0 and 57,700 at the Athabasca Basin): IGRF for 2027-01-01, worked out with ppigrf.
- **Half-width rules:** 1.305 for a sphere's gravity, 1 for a horizontal cylinder's, 2 for a vertical dipole's field. They come from the formulas, and the tests check them.
- **Ordinary rock's K, U and Th:** upper continental crust, Rudnick and Gao (2003).
- **Water saturation:** Archie, with a = 1 and m = n = 2. **Gas:** the root of the mean square of density and neutron porosity.
- **What resistivity a wet rock reads in the drawings:** Archie, with water at 0.05 ohm-metres.

Which survey suits which target, how deep each sees, how much the chargeability of each rock is, how the EM curves fade, and how a rock is named from its logs (`guessRock` in `app.js`) are this tool's own simplifications.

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

- `/projects/assets/css/2026-12-23/`: `tool.css` (the base look), `popup.css` (the Guide pop-up), `learn.css` (lessons, practice and tools) and `scroll.css` (scroll bars)
- `/projects/assets/js/2026-12-23/`: `look.js`, `remember.js`, `pin.js`, `guide.js`, `popup.js`, `learn.js`, `install.js` and `store.js`

To move it to a newer release, change `2026-12-23` in `docs/index.html` and `docs/sw.js`, and check
the tool still looks and works right. Details are in the main site's `docs/projects/assets/README.md`.

Lessons done, scores and what you type are kept on the device (localStorage, `geophysics-guide`), and never sent.
