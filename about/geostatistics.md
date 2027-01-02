# Geostatistics Guide

For learning to fill in between samples, and to say how sure you are. It's about the method itself, for any field, and not only for ore.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** variogram from samples, estimate one spot, map from samples, cross-validation, simulate from samples, declustered average, describe a list, normal scores, variogram at a distance, sample spacing, from samples to blocks, chance it's over a limit, turning logs back, Moran's I, which method, notable places and a glossary
- **Covers:** 88 lessons: overview, statistics first, looking at spatial data, the variogram, kriging, trends and helpers, odds and limits, simulation, checking and deciding, beyond a fixed map, and in practice

Michael asked for this (2027-01-01). He hasn't said what he most wants from it.

Live at **[raiwet.ca/guides/geostatistics](https://raiwet.ca/guides/geostatistics/)**.

## Where it stops

- **Ore** is the Resource Estimation Guide's: wireframes, domains, block models, cut-offs, capping, neighbourhood analysis, classes and reporting. Where both have a topic, such as kriging by hand, this one explains why it works, and that one does it on a deposit
- **Plain statistics** is the Statistics Guide's. **Making and styling maps** is Maps and GIS's. **Duplicates and standards** are QA/QC's

## Files

| File | What it is |
| --- | --- |
| `docs/geostatistics/index.html` | The page, and the Guide |
| `docs/geostatistics/assets/css/style.css` | This guide's own colours, and the shades on its maps |
| `docs/geostatistics/assets/js/field.js` | All of the sums, and the made-up ground that most lessons sample: copper in till, 2 km by 2 km |
| `docs/geostatistics/assets/js/facts.js` | Sets of facts to flip through (`SETS`), history (`TALES`), what "Which method?" picks from (`METHODS`), and the glossary |
| `docs/geostatistics/assets/js/places.js` | Real studies, for the shared `cases.js` |
| `docs/geostatistics/assets/js/figures.js` | The drawings |
| `docs/geostatistics/assets/js/practice.js` | The kinds of practice problem |
| `docs/geostatistics/assets/js/explorers.js` | What you play with in the lessons |
| `docs/geostatistics/assets/js/lessons.js` | The lessons, in order |
| `docs/geostatistics/assets/js/app.js` | The tools |
| `tests/make-geostatistics.py` | Makes `tests/fixtures-geostatistics.json`: answers from PyKrige and GSTools to test against |

The lessons, practice and tabs are shared, on the main site: `learn.js`, `learn-parts.js` and their styles.

## Before relying on it

- **Don't use it to clear a well, clean up a site, or report a resource.**
- **Kriging is checked** against PyKrige 1.7.3 and GSTools 1.7.0: ordinary, simple, with a trend, and with a direction, for three shapes. Block kriging, collocated cokriging and samples with error are only checked against what they should do.
- **It's flat.** Nothing is in 3D, so it isn't for drill holes.
- **The variogram that's fitted for you** has one shape, and is the same in every direction. It's weighted toward near groups and ones with many pairs.
- **"Simulate from samples"** works on normal scores, with a few hundred random waves and then kriging. It can't go past the highest or lowest sample, and it always fits an exponential. It hasn't been compared with another program's.
- **"From samples to blocks"** assumes that samples and blocks are both lognormal.
- **Lognormal kriging's correction** is the one for simple kriging.
- **Rules of thumb** (30 pairs, 8 to 20 samples, half to two thirds of the range, 80% to 90% on a grid) are common habits.
- **No tool has been tried on real samples,** and no geostatistician has gone over it.

## Where it comes from

Looked up on 2027-01-01. Papers were read as abstracts or summaries, not in full:

- **History:** Chilès and Desassis (2018), [Fifty Years of Kriging](https://link.springer.com/chapter/10.1007/978-3-319-78999-6_29), for Krige, Matheron, Carlier, Gandin, the centre in 1968, Journel (1974) and Lindgren and others (2011). Cressie (1990), *The Origins of Kriging*
- **Midwest:** [Journel and Isaaks (1984)](https://link.springer.com/doi/10.1007/BF01033030)
- **Arrow:** Boisjoli, Batty and Hillacre, for the Canadian Institute of Mining, Metallurgy and Petroleum
- **Arsenic in Saskatchewan's wells:** [McLeod, Bharadwaj, Epp and Waldner (2017)](https://ideas.repec.org/a/gam/jijerp/v14y2017i9p1065-d112153.html)
- **Weyburn, the Birdbear aquifer and the McMurray:** reports of the University of Alberta's Centre for Computational Geostatistics
- **Shrimp off Sept-Îles:** [a Fisheries and Oceans research document](https://waves-vagues.dfo-mpo.gc.ca/library-bibliotheque/134436.pdf)
- **Lake Superior:** MacLeod (2006), at what's now Toronto Metropolitan University. **Beaufort Shelf:** Jerosch (2013)
- **Channel Tunnel:** [Blanchin and Chilès (1993)](https://link.springer.com/doi/10.1007/BF00891054), and Lark and others for what the engineers were avoiding
- **Arsenic in Bangladesh:** the British Geological Survey, and [its study with disjunctive kriging](https://www.doi.org/10.1007/S00254-003-0837-7)
- **Swiss rain:** Dubois's notes for the Spatial Interpolation Comparison of 1997
- **Meuse:** gstat's documentation

General knowledge, not one source, **so check before quoting:** the wheat trials of 1911, Sichel, Matérn, GSLIB's and Strebelle's dates, Walker Lake's 78,000 points, what won the Swiss contest, what each program does, how "Krige" is said, the robust formula (Cressie and Hawkins, 1980), and the advice for each field.

### Look up now and then

- Which free programs are still kept up (`programs` in `facts.js`)

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `geostatistics-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type or paste is never sent.

## When changing it

- **The made-up ground comes from `SEED` in `field.js`.** It was picked from 400, because its variogram is clear, it's longer along the ice's direction, and kriging beats the simpler ways on it, as it should on average. Change it, and the words in the lessons and some numbers in the tests have to be checked again.
- **Samples are one box for every tool** (`samples`), and so is the typed variogram (`model-…`). Keep those names.
- **An exponential or Gaussian range is the practical one,** at 95%, everywhere in this guide.
- **A set, a history or something to play with** has to be used in a lesson. A test checks.
