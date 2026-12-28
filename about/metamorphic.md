# Metamorphic Guide

For learning metamorphic rocks, practising them, and doing the sums.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** facies, what a rock becomes, minerals to look up, contact metamorphism, garnet thermometry, mineral assemblages, reactions, protolith from chemistry, single-mineral thermometry, garnet–plagioclase barometry, pressure–temperature paths, closure temperature and cooling, water released, notable places and a glossary
- **Covers:** 66 lessons, from how rock changes to logging core, with Saskatchewan, the rest of Canada and the world

To name a rock, the [Rock Classifier](https://raiwet.ca/rock-classifier/) does it.

Live at **[raiwet.ca/guides/metamorphic](https://raiwet.ca/guides/metamorphic/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/metamorphic/index.html` | The page, and the Guide |
| `docs/metamorphic/assets/css/style.css` | This guide's own colours |
| `docs/metamorphic/assets/js/metamorphic.js` | What rocks become, the minerals, textures, settings and reactions. To add or change one, start here |
| `docs/metamorphic/assets/js/heating.js` | The sums: facies, depth, aluminum silicates and garnet heat |
| `docs/metamorphic/assets/js/sums.js` | The newer sums: thermometers, pressure, what minerals share, protolith from chemistry, closure temperature, water and paths |
| `docs/metamorphic/assets/js/facts.js` | Sets of facts for the lessons, and the glossary |
| `docs/metamorphic/assets/js/places.js` | Places in Saskatchewan, Canada and the world, and what each teaches. `docs/assets/js/cases.js`, shared by the guides, turns them into lessons, problems and a tool |
| `docs/metamorphic/assets/js/figures.js` | The drawings |
| `docs/metamorphic/assets/js/practice.js` | The kinds of practice problem |
| `docs/metamorphic/assets/js/explorers.js` | What you play with in the lessons |
| `docs/metamorphic/assets/js/lessons.js` | The lessons, in order |
| `docs/metamorphic/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock and beds are drawn by `docs/assets/js/rocks.js`, shared by the guides here.

## Before relying on it

- **Its asbestos and rock strength notes don't say what's safe.** Real cases need an engineer or a hygienist.
- **The assemblage tool uses rough ranges for ordinary rock.**

## Where it comes from

- **Andalusite, kyanite and sillimanite:** Holdaway (1971), who has them meet at about 500 °C and 3.8 kilobars. Later work puts it at 4 to 4.5 kilobars and up to 550 °C. The edges are drawn straight.
- **Garnet and biotite:** Ferry and Spear (1978). It ignores calcium and manganese in the garnet, which later versions allow for.
- **The facies map:** simplified from the usual textbook charts, with straight edges, in `heating.js`. The books don't agree on exactly where they go.
- **Minerals in mud:** Barrow's order. The heats are rough middles. A careful study in Tibet found staurolite at 580 °C and sillimanite at 670 (Weller and others, 2013), which fits.
- **Depth:** crust of 2.8 g/cm³, so 1 kilobar is 3.64 km.
- **Melting with water:** round numbers for the granite solidus: 725 °C at 1 kilobar, 650 at 4, 620 at 10.
- **Heat beside magma:** `docs/assets/js/heat.js`, shared with the Igneous Guide.
- **Under the Athabasca Basin:** the Wollaston Group reached amphibolite to granulite facies (Manitoba Geological Survey, PRES2026-14), and monazite gives ages of about 1,816 and 1,812 million years (Saskatchewan Geological Society, 1999).

What each mineral looks like and what it says are general geology, not from one source.

### Added on 2026-12-26

- **Titanium in biotite:** Henry, Guidotti and Thomson (*American Mineralogist*, 2005). The constants were checked against the abstract.
- **Zirconium in rutile:** Tomkins, Powell and Ellis (2007). The constants are from memory: compare them with the paper. **Titanium in zircon:** Ferry and Watson (2007), checked against the abstract.
- **Order of graphite:** Beyssac and others (2002), T = 641 − 445 × R2, for 330 to 650 °C.
- **Garnet and plagioclase:** Koziol and Newton (1988), in the form given by Spear (1993). Both minerals are taken as ideal mixes, so it can read a bit high.
- **Closure temperature:** Dodson (1973). Hornblende is Harrison (1981), and matches the temperatures in his abstract. The rates for muscovite, biotite, titanite and apatite are from memory.
- **Mineral ranges** (`RANGES`), **water contents** (`HELD`), **reaction temperatures** (`REACTIONS`) and the **limits for guessing a protolith** are rounded general knowledge, not from one source.
- **Flin Flon** (430 to 480 °C, 3 to 4.5 kilobars): Lazzarotto and others (2020). **Kisseynew** (about 750 °C): Kraus and Menard (1997), and the Manitoba Geological Survey (GS-10, 2006), which has 775 °C and 6.8 kilobars.
- **Tantato Domain:** Baldwin and others (2004) for the eclogite (18 to 20 kilobars). The Athabasca granulite terrane's size is from Williams and others.
- **Nuvvuagittuq:** 4.16 billion years, Sole and others (*Science*, 2025). Some geologists still doubt the oldest ages.
- **Dams:** Malpasset, 423 deaths (Duffaut and Larouzée, and others). St. Francis, at least 431 (USGS); counts vary.
- **Asbestos:** the Canadian Encyclopedia for Val-des-Sources, and the *Canada Gazette* for the 2018 ban.
- **Sketches, not data:** the strength of the crust, how much mudstone melts, how dense a sinking plate is, and the shock ladder.

Most other dates, sizes and stories in the lessons and in `places.js` are general geology, not from one source.

### Look up now and then

- How many impact craters Canada has (31 in the lesson).
- Whether the oldest rock is still Nuvvuagittuq, and the oldest blueschist about 800 million years.
- Whether the mines named (Seabee, Lac des Îles) are still running.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `metamorphic-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It explains what names mean, and leaves naming a rock to the Rock Classifier.**
