# Sequence Stratigraphy Guide

For learning sequence stratigraphy, practising it, and trying it on a coast that builds itself.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** build a coast and drill it, room for sediment, relative sea level, surfaces, cycles in a gamma-ray log, lining up wells, matching two sections, accumulation rates, Fischer plots, how long a cycle took, orbital beats in a log, clinoforms, the continent's big sequences, real places and a glossary

It has 72 lessons in nine sections, since 2026-12-28 (it had 17). Canada and the world are in it.

Live at **[raiwet.ca/guides/sequence-stratigraphy](https://raiwet.ca/guides/sequence-stratigraphy/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/sequence-stratigraphy/index.html` | The page, and the Guide |
| `docs/sequence-stratigraphy/assets/css/style.css` | This guide's own colours |
| `docs/sequence-stratigraphy/assets/js/sequences.js` | The tracts, surfaces, patterns, log shapes and big sequences. To add or change one, start here |
| `docs/sequence-stratigraphy/assets/js/margin.js` | The coast that builds itself, and the sums |
| `docs/sequence-stratigraphy/assets/js/sums.js` | The newer sums: relative sea level, cycles in a log, wells on a marker, gaps, rates, beats, clinoforms |
| `docs/sequence-stratigraphy/assets/js/facts.js` | Sets of facts to flip through in the lessons, and the glossary |
| `docs/sequence-stratigraphy/assets/js/places.js` | Real places in Saskatchewan, Canada and the world |
| `docs/sequence-stratigraphy/assets/js/figures.js` | The drawings |
| `docs/sequence-stratigraphy/assets/js/practice.js` | The kinds of practice problem |
| `docs/sequence-stratigraphy/assets/js/explorers.js` | What you play with in the lessons |
| `docs/sequence-stratigraphy/assets/js/lessons.js` | The lessons, in order |
| `docs/sequence-stratigraphy/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock and beds are drawn by `docs/assets/js/rocks.js`, shared by the guides here.

## Before relying on it

- **The coast is a simple model, for learning.** Don't match it to a real basin.
- **Relative sea level** treats the sea's swing as an even wave. Real ice-age swings fall slowly and rise quickly.
- **Gamma-ray cycles** picks the muddiest points and looks at what's between. It sees one log's shape, not the rock. A coal reads clean, and feldspar or uranium makes sand look muddy. It was tested only on made-up logs.
- **Orbital cycles** will often fit three beats to something, because the rate is unknown. It has no test against random wiggle. Treat a fit as a hint.
- **Accumulation rates** and **clinoform heights** don't undo squeezing.
- **Graphic correlation** flags a stretch where one section is under a third as thick as expected. That limit was chosen for this guide.
- **Sketches, not measurements:** organic carbon against mud rate, how fast each kind of basin sinks, the rebound curves, the orbit's curves (built from its main beats, not from astronomers' tables), and the river channels.
- **The Bakken's tracts are still argued over,** and the lesson says so. Which tract each Mannville unit belongs to also depends on the author.
- **From general knowledge, and not checked one by one:** most of the places' sizes, dates and stories, how thick each Saskatchewan unit is, Duperow and Birdbear cycle counts beyond the source below, sinking rates, reef growth rates, peat growth, and how deep waves cut.
- **To check now and then:** how fast the sea is rising (4 to 5 mm a year), whether New Jersey is still the best test of global falls, and the newest sea-level curve (Haq and Ogg, 2024).
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Tracts and surfaces:** the scheme in Catuneanu and others (2009), *Towards the standardization of sequence stratigraphy*, with four tracts, simplified.
- **The coast that builds itself:** this guide's own model, explained at the top of `margin.js`. Each step's sediment fills one fixed shape, so the coast ends up where the volumes match. It leaves out waves, currents, squeezing and bending of the crust.
- **Room and weight:** a filled basin sinks under its load. With mantle at 3.3 g/cm³ and water at 1.03, a 10 m rise can hold about 21 m of sediment at 2.2.
- **Cratonic sequences:** Sloss (1963). The ages are rough, and which rocks belong to each in Saskatchewan follows the usual Williston Basin charts (North Dakota Geological Survey, MS-63).
- **Viking Formation:** late Albian, 106.4 to 99.6 million years by the Geological Survey of Canada's lexicon. Its surfaces around Dodsland and Hoosier have been read as waves planing the sea floor as the sea came back (Ferdous, CSEG 2006).
- **The orbit's beats:** 19, 23, 41, 100 and 405 thousand years. The short ones were shorter in the distant past, because the Moon was closer.
- **Sea level since the ice age:** Lambeck and others (2014), about 134 m lower with 52 million km³ more ice. Meltwater Pulse 1A: 8.6 to 14.6 m (Liu and others, 2016), or 15.7 to 20.2 m (Lin and others, 2021).
- **Relative sea level:** worked out from an even wave plus steady sinking, and tested by adding up small steps.
- **Beats in a log:** least squares, the way Lomb (1976) and Scargle (1982) did it. **Graphic correlation:** Shaw (1964).
- **Mannville around Lloydminster:** Morshedian and others (Saskatchewan Geological Survey, 2011). **Its valleys in the south:** up to 74 m deep, from a Geological Survey of Canada study.
- **Bakken:** Angulo and Buatois (AAPG, 2012), who list the earlier readings, LeFever, and Kreis and others.
- **Duperow and Birdbear:** the Manitoba and North Dakota geological surveys. The count of up to 27 cycles is from a general source.
- **Cardium at Pembina and Carrot Creek:** Leggitt, Walker and Eyles (AAPG, 1990), with 2,470 logs and up to 20 m of relief.
- **Belly River and Bearpaw:** the Geological Survey of Canada's lexicon, and recent papers with new ash dates.
- **Global curves:** Haq and others (1987) and the comments by Christie-Blick and others (1988); Haq and Ogg (2024).
- **Rock salt from seawater:** about 1.3 m from each 100 m, from how much salt seawater holds.
- **Fischer plots:** each cycle's thickness less the average, added up. They need about 50 cycles to mean much (Sadler and others, 1993).

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `sequence-stratigraphy-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its drawings of a coast come from a small model** (`margin.js`), so they always agree with each other. Change the model, not the drawings.
- **Copy its `lines` in `app.js`** for reading pasted rows of numbers with or without names.
