# Biology Guide

For learning biology from the start, practising it, and working things out.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** a genetic cross, DNA to protein, a gene pool, a growing population, how varied a place is, and magnification

Live at **[raiwet.ca/guides/biology](https://raiwet.ca/guides/biology/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/biology/index.html` | The page, and the Guide |
| `docs/biology/assets/css/style.css` | This tool's own colours |
| `docs/biology/assets/js/living.js` | The reference facts: sizes, parts of a cell, when lines split, big events and the genetic code |
| `docs/biology/assets/js/genes.js` | What can be worked out: DNA, crosses, gene pools, growth and variety |
| `docs/biology/assets/js/figures.js` | The drawings |
| `docs/biology/assets/js/practice.js` | The kinds of practice problem |
| `docs/biology/assets/js/explorers.js` | What you play with in the lessons |
| `docs/biology/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/biology/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **It isn't medical advice,** and can't say anything about your own genes or health.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where the facts come from

- **When each line split from ours:** rounded from [TimeTree](https://timetree.org), which gathers published estimates. The oldest are the least certain.
- **Big events:** boundaries from the International Chronostratigraphic Chart (Cambrian 538.8, end-Permian 251.9, end-Cretaceous 66.0 million years), and rounded published estimates for the rest.
- **The genetic code:** the standard one (NCBI's table 1). The tests check it.
- **How fast oxygen drifts:** 2 × 10⁻⁹ m²/s in water, and time = distance² / (2 × that).
- **Carriers:** Hardy-Weinberg. **Biodiversity:** Shannon's index with the natural log, and Simpson's 1 − D.
- **Sizes and counts:** ordinary textbook values, rounded.

The curves for enzymes, light, body temperature and antibodies are made up, to show the usual shape. So are the populations in the lesson on selection, though the sums behind them are the real ones.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `biology-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.
