# Geology Guide

For learning geology from the start, practising it, and looking things up. Saskatchewan comes first, then Canada, then the world.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** geologic time, dating, rates, Saskatchewan's layers, Canada's regions, notable events, rock identification, grain sizes, plate motion, magnetism, temperature at depth, isostasy, earthquakes, magnitude from a fault, chance over time, tsunamis, eruptions, slopes, impact craters, bed thickness, groundwater and a glossary

Live at **[raiwet.ca/guides/geology](https://raiwet.ca/guides/geology/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/geology/index.html` | The page, and the Guide |
| `docs/geology/assets/css/style.css` | This tool's own colours, and the rocks' |
| `docs/assets/js/time.js` | Geological time, what happened when, and how rocks are dated. Shared by the guides |
| `docs/geology/assets/js/earth.js` | The Earth's layers, plates, earthquakes, grains, places and rocks |
| `docs/geology/assets/js/saskatchewan.js` | The layers under southern Saskatchewan |
| `docs/geology/assets/js/canada.js` | Canada's regions, parts of the Shield, impact craters and fossil sites |
| `docs/geology/assets/js/events.js` | Earthquakes, eruptions, landslides and extinctions, in Canada and the world. Add new ones here |
| `docs/geology/assets/js/sums.js` | Heat, isostasy, faults, waves, chances, slopes, craters, latitude |
| `docs/geology/assets/js/facts.js` | Common minerals, rocks to identify, shaking, slope failures and the glossary |
| `docs/geology/assets/js/figures.js` | The drawings. Rock and beds come from `docs/assets/js/rocks.js`, shared by the guides here |
| `docs/geology/assets/js/practice.js` | The kinds of practice problem |
| `docs/geology/assets/js/explorers.js` | What you play with in the lessons |
| `docs/geology/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/geology/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **The hazard tools don't say whether a place is safe.** Use official maps, warnings and a qualified engineer.

## Where the numbers come from

- **Geological time:** the International Commission on Stratigraphy's chart, 2024/12. The 2026/06 chart changed three ages inside the Triassic and Permian, and none used here. [stratigraphy.org/chart](https://stratigraphy.org/chart)
- **Events:** widely used round numbers. Many are still debated, above all the first life and the first oxygen.
- **Inside the Earth:** depths, pressures and densities from PREM (Dziewonski and Anderson, 1981). Temperatures are middling estimates, and uncertain.
- **Half-lives:** uranium and potassium from Steiger and Jäger (1977). Rubidium-87 is 49.61 billion years (Villa and others, 2015), samarium-147 is 106 billion, rhenium-187 is 41.6 billion, and carbon-14 is 5,700 years.
- **Grain sizes:** Wentworth (1922).
- **How easily water moves:** the middle, on a log scale, of the ranges in Domenico and Schwartz (1990). Real ground varies by thousands of times.
- **Saskatchewan's layers:** the usual order from the Saskatchewan Stratigraphic Correlation Chart, checked against the [charts made with Manitoba](https://www.gov.mb.ca/iem/geo/willistontgi/downloads/tgi_strat_column.pdf) (TGI II). How thick they're drawn is only to fit the names.
- **Potash depths:** [USGS SIR 2010-5090-CC](https://pubs.usgs.gov/sir/2010/5090/cc/sir20105090cc.pdf), and its picture of Belle Plaine, mined at about 1,500 m.
- **Earthquakes:** [Earthquakes Canada](https://earthquakescanada.nrcan.gc.ca/), the U.S. Geological Survey, and NOAA's list of significant earthquakes. The 1909 Prairie earthquake is from [Bakun and others, 2011](https://www.usgs.gov/publications/16-may-1909-northern-great-plains-earthquake). The 2026 Venezuela deaths are the count as of December 2026.
- **Volcanoes:** Natural Resources Canada, the threat ranking of [Kelman and Wilson](https://emrlibrary.gov.yk.ca/gsc/open_files/8790/of_8790.pdf), [Tseax](https://www.frontiersin.org/articles/10.3389/feart.2022.910451) (Le Moigne and others, 2022), and the Smithsonian's Global Volcanism Program. The explosivity given for Tseax and Laki is rough: both were mostly lava.
- **Landslides:** the Geological Survey of Canada's map of historical fatal landslides, and the Canadian Encyclopedia.
- **Impact craters:** the Earth Impact Database, and the [Encyclopedia of Saskatchewan](https://www.esask.uregina.ca/entry/astroblemes.html). Lists disagree on widths.
- **The oldest rock:** Acasta at 4.03 billion years, and Nuvvuagittuq at 4.16 billion (Sole and others, Science, 2025), which is still debated.
- **Fossil sites:** Parks Canada, UNESCO and the Royal Saskatchewan Museum.
- **Nuclear waste:** the Nuclear Waste Management Organization, as of 2026. **Carbon storage:** SaskPower's updates on Boundary Dam, and the Petroleum Technology Research Centre on Aquistore. Check both again each year or so.
- **Magnitude from a fault:** Hanks and Kanamori (1979). **Craters:** Collins, Melosh and Marcus (2005). **Sea floor depth:** Parsons and Sclater (1977). **Explosivity:** Newhall and Self (1982). **Slopes:** the infinite slope equation, in any geotechnical textbook.
- **From general knowledge, not one source:** speeds that move each grain size, the soil strengths in the slope tool, typical heat flow and rates, the depths to the Shield under cities, ages of layers in the seaway lesson, and how often eruptions of each size happen. They're rounded.
- **The Regina well:** U of R Regina 3-8-17-19 W2, 1979. [Final well report](https://publications.gc.ca/site/eng/9.835840/publication.html) (L.W. Vigrass), and [GRC Transactions 47, 2023](https://publications.mygeoenergynow.org/grc/1034816.pdf) for its heat: about 30 °C per km, and up to 62 °C at the Shield.

The chart of minerals in igneous rock, the temperatures rocks change at, and the beds in each place are simple versions of what's in most textbooks.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `geology-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It's the starting point for the geology guides.** Copy its sections on hazards, Canada and Saskatchewan when broadening another guide.
- **New earthquakes, eruptions and landslides go in `events.js`.**
- **Its slope, tsunami and earthquake tools are for learning only,** and point to official warnings and engineers. Keep that.
- **`saskatchewan.js` is a short version of Stratigraphy's Saskatchewan page.** If a fact changes in one, check the other.
