# Mineralogy Guide

For learning mineralogy from the start, practising it, and using it for real work.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** identifying a grain in thin section, interference colours, plagioclase, analyses to formulas, X-ray lines, clays, infrared features, cells, classes and zones, 2V, density, percentages and grades, point counts, thermometers, radiation damage, mantle garnets, choosing a method, hazards and a glossary. Notable places covers Saskatchewan, Canada and the world

Live at **[raiwet.ca/guides/mineralogy](https://raiwet.ca/guides/mineralogy/)**.

For naming a mineral in the hand, there's the [Mineral Identifier](https://raiwet.ca/mineral-identifier/). This guide links to it by mineral name.

## Files

| File | What it is |
| --- | --- |
| `docs/mineralogy/index.html` | The page, and the Guide |
| `docs/mineralogy/assets/css/style.css` | This tool's own styles |
| `docs/mineralogy/assets/js/minerals.js` | The reference data. To add a mineral to the microscope tool, copy a line in `SLIDES` |
| `docs/mineralogy/assets/js/structures.js` | More reference data: silicate families, sheets and clays, lattices, the 32 classes, forms, X-ray cells and lines, and where minerals plot |
| `docs/mineralogy/assets/js/optics.js` | Light through a slice (colours, interference figures, 2V), plagioclase, and heat and pressure |
| `docs/mineralogy/assets/js/crystals.js` | Crystals from the size of their cells: angles, spacings, X-ray angles, density, and the faces each class makes |
| `docs/mineralogy/assets/js/formulas.js` | Formulas, analyses, and weighing in water |
| `docs/mineralogy/assets/js/sums.js` | The newer maths: how ions fit, zones, thermometers, radiation damage, mantle garnets, amounts |
| `docs/mineralogy/assets/js/places.js` | Places in Saskatchewan, Canada and the world, and what each teaches. `docs/assets/js/cases.js`, shared by the guides, turns them into lessons, problems and a tool |
| `docs/mineralogy/assets/js/facts.js` | What's looked up: ions, causes of colour, fluorescence, infrared features, lab methods, hazards, ore minerals and the glossary |
| `docs/mineralogy/assets/js/figures.js` | The drawings, including the made-up thin sections |
| `docs/mineralogy/assets/js/figures-structures.js` | The drawings of how crystals are built, X-ray patterns and triangles |
| `docs/mineralogy/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/mineralogy/assets/js/explorers.js` | What you play with in the lessons |
| `docs/mineralogy/assets/js/practice.js` | The kinds of practice problem |
| `docs/mineralogy/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js` and `learn.css`, on the main site.

## Before relying on it

- **A tool's best match isn't an identification.** Several minerals share the same properties, and asbestos in particular needs a lab.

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
- **Ferric iron:** Droop (1987), for garnet, pyroxene and spinel.
- **Radii of ions:** Shannon (1976), at the usual coordination. Oxygen is 1.36. Limits of the radius ratio are Pauling's.
- **Titanium in zircon:** Ferry and Watson (2007). **In biotite:** Henry and others (2005). **Garnet and biotite:** Ferry and Spear (1978), as written by Brady (Smith College). **Aluminium in hornblende:** Mutch and others (2016), and Schmidt (1992).
- **Radiation damage:** the usual decay equation, with the stages of Murakami and others (1991): 3 and 8 × 10¹⁸ decays a gram.
- **Mantle garnets:** Grütter and others (2004), Lithos 77, in the order they say to test. Classes G3 to G5 overlap with garnet from the crust.
- **Percent from X-ray peaks:** Chung's method (1974). The ratios are typical ones for the strongest line, from memory of the powder diffraction file: check them before relying on them.
- **How deep a microprobe's beam goes:** Kanaya and Okayama (1972). **Liberation:** Gaudin's cube model (1939).
- **Infrared features:** typical positions, as in the AusSpec manuals and published reviews. Depths and widths in the drawings are sketches.
- **Asbestos:** the six minerals, and the size of fibre counted, in the Canada Occupational Health and Safety Regulations. The 2018 ban is federal.
- **Athabasca clays:** Wasyliuk (2002, University of Saskatchewan), Joyce and others (2016, McArthur River), and Earle and others (1999, Key Lake).
- **How many minerals there are:** the IMA's list, over 6,000 as of 2024. It grows by about 100 a year.
- **From general knowledge, not one source:** which minerals glow and what colour, the typical garnet mixes, sizes and depths in weathered ore, what each lab method can detect, and what's in each uranium, lithium and rare earth mineral.
- **Hardness and density:** copied from the Mineral Identifier's `minerals.js`.
- **Brightness of opaque minerals:** Craig and Vaughan's values for pyrite (51.7), galena (42.9) and magnetite (19.9). The rest are rounded typical values.
- **A drying sea:** calcite at half, gypsum at 20%, halite at 10%, potash at 5%. Books vary by a few percent.

What goes with what, what turns into what, and how a grain is ranked (`rankSlides` in `app.js`) are this tool's own rules of thumb.

### Canada and the world

- **Mont Saint-Hilaire:** the [IUGS](https://iugs-geoheritage.org/?p=10785), with 445 minerals, 73 of them first found there. The count grows.
- **Athabascaite and Saskatchewan's other new minerals:** Mindat, and Canadian Rockhound (1999). **Pyrrhotite in concrete:** Duchesne and others, RILEM Technical Letters, and the U.S. Geological Survey.
- **From general knowledge, not one source:** the rest, including dates, sizes and deaths. They're the usual rounded figures.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `mineralogy-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It's meant for people into crystallography and optical mineralogy too.** Use the proper names (phyllosilicates and so on) beside the plain ones.
- **Its thin sections are drawn from each mineral's own numbers,** so a mineral added to `SLIDES` draws itself.
- **Hardness and density are copied from the Mineral Identifier.** Keep them the same.
