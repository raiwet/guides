# Mineralogy Guide

For learning mineralogy from the start, practising it, and using it for real work.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** naming a grain in thin section, interference colours, plagioclase from its twins, an analysis to a formula, what's in a formula, X-ray lines, crystal cells and faces, the 32 classes, 2V from indices, density, and which minerals go together

Live at **[raiwet.ca/mineralogy-guide](https://raiwet.ca/mineralogy-guide/)**, served by GitHub Pages from `docs/`.

For naming a mineral in the hand, there's the [Mineral Identifier](https://raiwet.ca/mineral-identifier/). This guide links to it by mineral name.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own styles |
| `docs/assets/js/minerals.js` | The reference data. To add a mineral to the microscope tool, copy a line in `SLIDES` |
| `docs/assets/js/structures.js` | More reference data: silicate families, sheets and clays, lattices, the 32 classes, forms, X-ray cells and lines, and where minerals plot |
| `docs/assets/js/optics.js` | Light through a slice (colours, interference figures, 2V), plagioclase, and heat and pressure |
| `docs/assets/js/crystals.js` | Crystals from the size of their cells: angles, spacings, X-ray angles, density, and the faces each class makes |
| `docs/assets/js/formulas.js` | Formulas, analyses, and weighing in water |
| `docs/assets/js/figures.js` | The drawings, including the made-up thin sections |
| `docs/assets/js/figures-structures.js` | The drawings of how crystals are built, X-ray patterns and triangles |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js` and `learn.css`, on the main site.

## Where the numbers come from

- **Under the microscope** (refractive index, birefringence, 2V, sign, extinction): ATHENA OpticMin, by Perroud, Schmidt and Süssenberger, University of Geneva. Zircon, halite and sylvite are standard handbook values. A few drawings use a more typical birefringence than the most it can be (`usual`).
- **Plagioclase from its stripes:** the ranges in Ankara University's thin section tables (GEO202), joined with straight lines: 20 degrees at An0, 12 at An10, 0 at An20, 12 at An30, 28 at An50, 39.5 at An70, 52 at An90. For plagioclase that cooled slowly.
- **Colours:** worked out from the light that gets through at 24 wavelengths, with the CIE 1931 curves as fitted by Wyman, Sloan and Shirley (2013). The same idea as Sørensen (2013). Colours too strong for a screen are clipped.
- **Interference figures:** Fresnel's rule for the direction light vibrates, with the plate at 551 nm.
- **Crystals:** each cell is a real mineral's (zircon, beryl, calcite, forsterite, orthoclase, albite). The tests check the angles between faces against the textbook ones.
- **Kyanite, andalusite, sillimanite:** Pattison (1992) for where they meet, 550 degrees and 4.5 kilobars. Slopes fitted to Bohlen and others (1991) and rounded. Holdaway (1971) put it at 501 degrees and 3.8.
- **X-ray lines:** each line's place is worked out from the mineral's published cell (the sizes used by the standard powder patterns), and its strength is rounded from those patterns. The tests check places against published spacings.
- **Clay spacings** in air, with glycol and after 550 degrees: USGS Open-File Report 01-041.
- **The 32 classes:** built from the few moves that make each one. The tests check that every class has the right number of faces.
- **2V from three indices:** the exact formula in Wright (1951), American Mineralogist 36.
- **Triangles:** pyroxenes after Morimoto (1988), with the lines at 5, 20 and 45%. Feldspars split at every 20 An, with 10% as the limit for a third one.
- **Iron with three plus:** Droop (1987), for garnet, pyroxene and spinel.
- **Hardness and density:** copied from the Mineral Identifier's `minerals.js`.
- **Brightness of opaque minerals:** Craig and Vaughan's values for pyrite (51.7), galena (42.9) and magnetite (19.9). The rest are rounded typical values.
- **A drying sea:** calcite at half, gypsum at 20%, halite at 10%, potash at 5%. Books vary by a few percent.

What goes with what, what turns into what, and how a grain is ranked (`rankSlides` in `app.js`) are this tool's own rules of thumb.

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

Lessons done, scores and what you type are kept on the device (localStorage, `mineralogy-guide`), and never sent.
