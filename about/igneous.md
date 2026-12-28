# Igneous Guide

For learning igneous rocks, practising them, and doing the sums.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** rocks and textures to look up, mantle melting, cooling, fractional crystallization, mixing, assimilation, zircon and olivine, viscosity and density, gas and depth, settling, trace elements, isotopes, the CIPW norm, granite chemistry, heat from granite, environments, setting charts, crust thickness, notable places and a glossary
- **Covers:** 104 lessons, from melting to ore, with 30 on igneous environments (arcs, back-arcs, batholiths, rifts and the rest), with Saskatchewan, the rest of Canada and the world

To name a rock, the [Rock Classifier](https://raiwet.ca/rock-classifier/) does it. This is about what the name means.

Live at **[raiwet.ca/guides/igneous](https://raiwet.ca/guides/igneous/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/igneous/index.html` | The page, and the Guide |
| `docs/igneous/assets/css/style.css` | This guide's own colours |
| `docs/igneous/assets/js/igneous.js` | The rocks, textures, shapes, volcanoes and settings. To add or change one, start here |
| `docs/igneous/assets/js/magma.js` | The sums: melting, freezing, trace elements, zircon and olivine |
| `docs/igneous/assets/js/sums.js` | The newer sums: viscosity, density, gas, settling, trace elements, assimilation, isotopes, granites, heat and the norm |
| `docs/igneous/assets/js/environments.js` | The twenty igneous environments, and the sums and charts that tell them apart. To add or change one, start here |
| `docs/igneous/assets/js/facts.js` | Sets of facts for the lessons, a line of lavas, and the glossary |
| `docs/igneous/assets/js/places.js` | Places in Saskatchewan, Canada and the world, and what each teaches. `docs/assets/js/cases.js`, shared by the guides, turns them into lessons, problems and a tool |
| `docs/igneous/assets/js/figures.js` | The drawings |
| `docs/igneous/assets/js/practice.js` | The kinds of practice problem |
| `docs/igneous/assets/js/explorers.js` | What you play with in the lessons |
| `docs/igneous/assets/js/lessons.js` | The lessons, in order |
| `docs/igneous/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock and beds are drawn by `docs/assets/js/rocks.js`, shared by the guides here.

## Before relying on it

- **The cooling tool is heat moving through still rock.** Moving water cools things faster, and crystals growing slow it down.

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

### Added on 2026-12-25

- **Viscosity:** [Giordano, Russell and Dingwell (2008)](https://www.eoas.ubc.ca/~krussell/VISCOSITY/grdViscosity.html), without fluorine. Tested against the example in their tutorial. Crystals follow Einstein and Roscoe's rule, up to 60%.
- **Density:** Lange and Carmichael (1990), with Ochs and Lange (1999) for water, typed from memory. Compare them with the papers. They give 2,680 kg/m³ for basalt and 2,360 for rhyolite, as expected.
- **Water in magma:** Wilson and Head (1981).
- **Norm:** the usual CIPW rules. Tested against [pyrolite](https://pyrolite.readthedocs.io), a published program.
- **Melting and rare earths:** Shaw's equations (1970). How each mineral divides the rare earths are middling values (from McKenzie and O'Nions, 1991, and others). Chondrite is McDonough and Sun (1995).
- **Assimilation:** DePaolo (1981). **Granites:** Frost and others (2001). **Heat:** Rybach (1988). **Lava names:** Le Bas and others (1986).
- **Isotopes:** rubidium's decay is Villa and others (2015), and samarium's the usual 6.54 × 10⁻⁶ a million years.
- **Diamond:** the line between graphite and diamond is Kennedy and Kennedy (1976). The temperatures below continents are a simple model, not Hasterok's or Pollack's.
- **Sketches, not data:** where crust melts, where feldspars unmix, how crystals start and grow, and the map of diopside, forsterite and anorthite (its valleys are right to within a few percent, and it leaves out spinel).
- **Canada's volcanoes:** [Kelman and Wilson (2024)](https://doi.org/10.1139/cjes-2023-0074) for how threatening each is. [Le Moigne and others (2022)](https://doi.org/10.3389/feart.2022.910451) and Williams-Jones and others (2020) for Tseax. [Warwick and others (2022)](https://doi.org/10.1186/s13617-022-00114-1) for Mount Meager's last eruption, 2,360 years ago.
- **Franklin:** [Pu and others (2022)](https://doi.org/10.1126/sciadv.adc9430). **Ontong Java:** [Davidson and others (2023)](https://doi.org/10.1126/science.ade8666).
- **Fort à la Corne:** about 106 to 95 million years (Czas, University of Alberta, 2018).
- **Mount Meager's wells:** [ThinkGeoEnergy](https://www.thinkgeoenergy.com/?p=48512).
- **Kīlauea:** the U.S. Geological Survey, December 23, 2026 (58 episodes).
- **Diamond mines:** Diavik stopped in March 2026, and Ekati was to close by mid-August (CTV News and National Jeweler, July 2026).

What each rock looks like, where it forms, and most dates, sizes and discovery stories in the lessons and in `places.js` are general geology, not from one source.

### Igneous environments, added on 2026-12-28

Looked up, mostly as abstracts and search results, not whole papers:

- **Depth to the slab:** Syracuse and Abers (2006): 72 to 173 km by region, averaging 105. **Cold corner to 70 or 80 km:** Wada and Wang (2009).
- **Bonin forearc:** Reagan and others (2019 and 2023), and Expedition 352: basalt 51.9 to 51.3 million years ago, then boninite, and up to 120 km of new sea floor in under 2 million years.
- **Back-arc basins:** Taylor and Martinez (2003) for rates, and Bevis and others (1995) for the Lau Basin's 16 cm a year. Their water (1 to 1.5%) is from Wikipedia.
- **Coast Mountains flare-ups:** Gehrels and others (2009). The graph shows only high and low, not amounts.
- **Flin Flon:** Lucas and others (1996) and Stern and others (1995), as given in Manitoba Geological Survey reports. The shares (68, 20 and 12%) are from its 2006 report.
- **Hawaii's stages:** the U.S. Geological Survey. **Yellowstone's track:** the Survey, with the other view from Foulger, Christiansen and Anderson (2015). **Anahim:** Kuehn (2014) and BC Geological Survey.
- **Northwestern B.C.:** Edwards and Russell (2000) for stretching, and Thorkelson and others (2011) for a slab window.
- **East coast margins:** Welford (2024). **Nain and Flowers River:** Ducharme and others (2021).
- **Titanium and vanadium:** Shervais (1982). A later test found it doesn't separate settings well.
- **Granite chart:** Pearce, Harris and Tindle (1984). The corners are as in GeoPyTool, a published program.
- **Crust thickness:** Sundell and others (2021), from their page. They don't say which chondrite they used, so McDonough and Sun (1995) is assumed.

General knowledge, not one source: the other places' dates, sizes and stories, the depth of each level of intrusion, the usual chemistry of each environment, and how each is recognized. The drawings aren't to scale, except the sinking plate, which is a straight line where real ones bend.

### Look up now and then

- Whether Gahcho Kué is still running, whether the Ring of Fire has a mine, and whether anyone's drilling for power at Mount Meager.
- Whether Kīlauea's fountains have stopped.
- The oldest rock: a 2025 study dates part of Nuvvuagittuq, Quebec, at about 4.16 billion years. It's debated.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `igneous-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It explains what names mean, and leaves naming a rock to the Rock Classifier.**
- **An environment is one entry in `environments.js` and one drawing in `figures.js`** (`environment`). The lessons, a practice kind and the Environments tool all use it. Its `env_<id>` in `explorers.js` is made by itself.
- **Thorium against niobium is in the Geochemistry Guide,** so it's linked, not repeated.
- **`SETS` in `facts.js`** are short lists of facts that turn into something to flip through in a lesson, with no other code. Copy that for other guides.
- **Four of its tools share one set of boxes for an analysis.**
