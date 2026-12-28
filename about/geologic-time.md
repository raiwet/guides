# Geologic Time Guide

For learning the geologic time scale, practising it, and looking up what was going on when.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** an age to its name, a name to its ages, two ages compared, the time scale, a scale model, golden spikes, dating methods, Saskatchewan's rocks by age, uranium–lead, isochrons, weighted means, detrital zircon, carbon-14, age models, magnetic polarity, notable places and a glossary

It has 74 lessons in 11 sections, since 2026-12-28 (it had 18). Canada and the world are in it.

Live at **[raiwet.ca/guides/geologic-time](https://raiwet.ca/guides/geologic-time/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/geologic-time/index.html` | The page, and the Guide |
| `docs/geologic-time/assets/css/style.css` | This guide's own colours |
| `docs/geologic-time/assets/js/ages.js` | Each period’s story and name, the golden spikes, magnetic flips and Saskatchewan’s rocks. To add or change one, start here |
| `docs/geologic-time/assets/js/sums.js` | The dating sums: uranium–lead, isochrons, averages, sand grains, carbon-14, age models and magnetic polarity |
| `docs/geologic-time/assets/js/facts.js` | Sets to flip through in the lessons, and the glossary |
| `docs/geologic-time/assets/js/places.js` | Real places in Saskatchewan, Canada and the world. `docs/assets/js/cases.js` does the rest |
| `docs/geologic-time/assets/js/figures.js` | The drawings |
| `docs/geologic-time/assets/js/practice.js` | The kinds of practice problem |
| `docs/geologic-time/assets/js/explorers.js` | What you play with in the lessons |
| `docs/geologic-time/assets/js/lessons.js` | The lessons, in order |
| `docs/geologic-time/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. The time chart, its ages and its colours are `docs/assets/js/time.js` and `docs/assets/css/time.css`, shared by the guides here.

## Before relying on it

- **The dating tools are for learning and quick checks.** Lines count every point alike, and most ± cover chance only. For work to publish, use IsoplotR, CALIB or OxCal.
- **Every ±** is taken as two standard deviations.
- **Carbon-14 ages** are raw, not calibrated.
- **Age models** assume that sediment built up steadily.
- **Magnetic names** cover the last 5.2 million years. Older than that, only the two long stretches with no flips are listed.
- **Sketches, not data:** the strontium curve, the sand grain charts, the orbit chart and the cross-section in the lessons.
- **Extinction shares** are rounded, and studies differ.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Ages:** the International Commission on Stratigraphy's chart, 2026/06. From 2024/12, it changed the bases of the Olenekian, Anisian and Wuchiapingian. To update it, change `time.js`: every guide that uses it follows.
- **Golden spikes:** the commission's list. The base of the Cretaceous has none yet.
- **Colours:** the Commission for the Geological Map of the World, in `time.css`. Stages take their period's name in words, not a colour.
- **Magnetic flips:** The Geologic Time Scale 2012, for the last 6 million years.
- **Next changes to the chart:** a working group [chose a lower level for the base of the Cretaceous](https://www.sciencedirect.com/science/article/abs/pii/S0195667126000479) (2026), with no place picked. The Cambrian's subcommission [accepted a marker for its top stage](https://nysm.nysed.gov/museum-article/new-divisions-of-ancient-geologic-time) in February 2026. The base of the Cambrian [may be 538 to 533 Ma](https://pmc.ncbi.nlm.nih.gov/articles/PMC12342614/). The next chart is expected around 2026/12: check it, and change `time.js`.
- **Oldest rocks:** [University of Ottawa](https://www.uottawa.ca/research-innovation/news-all/new-study-confirms-oldest-rocks-earth-are-northern-canada), on the 2025 study of Nuvvuagittuq in Science.
- **Uranium–lead:** decay constants from Jaffey and others (1971), and ²³⁸U/²³⁵U of 137.818 (Hiess and others, 2012).
- **Youngest grains:** Dickinson and Gehrels (2009), three or more that overlap at two standard deviations.
- **Weighted mean and MSWD:** the usual formulas. The most scatter that's fine is 1 + 2√(2 ÷ (n − 1)) (Wendt and Carl, 1991).
- **Carbon-14:** the Libby half-life of 5,568 years, as is agreed for raw ages.
- **Athabasca:** [Geological Survey of Canada, 2003](https://download-telecharger.services.geo.ca/pub/nrcan_rncan/publications/STPublications_PublicationsST/214/214637/cr_2003_f02.pdf) for the sand grains. The ash at about 1,644 Ma is from general knowledge.
- **The asteroid clay in Saskatchewan:** [Nichols and others (1986)](https://pubs.usgs.gov/publication/70014520), and the [Royal Saskatchewan Museum](https://royalsaskmuseum.ca/discover/rsm-more/why-is-the-k-pg-boundary-so-clearly-identifiable-in-certain-parts-of-saskatchewan).
- **Older charts:** the Geological Society of America's 1983 one, and the commission's of 2004.
- **Anthropocene:** turned down as an epoch in March 2024 (International Union of Geological Sciences).
- **Saskatchewan:** rounded ages, from the province's stratigraphic correlation chart and published dates. Few of these rocks can be dated directly.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `geologic-time-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It teaches the subject. The Geologic Timescale (in the `geology` repo) is for looking things up.** When a new chart comes out, update the guides' shared `time.js` and that tool's `units.js`.
