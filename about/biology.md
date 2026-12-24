# Biology Guide

For learning biology from the start, practising it, and working things out.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** a genetic cross, DNA to protein, a gene pool, a growing population, how varied a place is, and magnification

Live at **[raiwet.ca/biology-guide](https://raiwet.ca/biology-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/living.js` | The reference facts: sizes, parts of a cell, when lines split, big events and the genetic code |
| `docs/assets/js/genes.js` | What can be worked out: DNA, crosses, gene pools, growth and variety |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where the facts come from

- **When each line split from ours:** rounded from [TimeTree](https://timetree.org), which gathers published estimates. The oldest are the least certain.
- **Big events:** boundaries from the International Chronostratigraphic Chart (Cambrian 538.8, end-Permian 251.9, end-Cretaceous 66.0 million years), and rounded published estimates for the rest.
- **The genetic code:** the standard one (NCBI's table 1). The tests check it.
- **How fast oxygen drifts:** 2 × 10⁻⁹ m²/s in water, and time = distance² / (2 × that).
- **Carriers:** Hardy-Weinberg. **Variety:** Shannon's index with the natural log, and Simpson's 1 − D.
- **Sizes and counts:** ordinary textbook values, rounded.

The curves for enzymes, light, body temperature and antibodies are made up, to show the usual shape. So are the populations in the lesson on selection, though the sums behind them are the real ones.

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

- `/projects/assets/css/2026-12-23/`: `tool.css` (the base look), `popup.css` (the Guide pop-up), `learn.css` and `learn-parts.css` (lessons, practice, tools and drawings) and `scroll.css` (scroll bars)
- `/projects/assets/js/2026-12-23/`: `look.js`, `remember.js`, `pin.js`, `guide.js`, `popup.js`, `learn.js`, `learn-parts.js`, `install.js` and `store.js`

To move it to a newer release, change `2026-12-23` in `docs/index.html` and `docs/sw.js`, and check
the tool still looks and works right. Details are in the main site's `docs/projects/assets/README.md`.

Lessons done, scores and what you type are kept on the device (localStorage, `biology-guide`), and never sent.
