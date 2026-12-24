# Math Guide

For learning math from the start, practising it, and doing the same sums for real.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** percents, equations, triangles, growth, a list of numbers, graphs, derivatives, and matrices

Live at **[raiwet.ca/math-guide](https://raiwet.ca/math-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/symbols.js` | Finds derivatives with algebra, and writes them out |
| `docs/assets/js/maths.js` | The maths, and what reads a typed formula |
| `docs/assets/js/matrices.js` | Matrices: solving, inverses, rank and eigenvalues |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where the sums come from

Everything is standard school and first-year math. Derivatives are found with algebra (`symbols.js`), and checked in the tests against slopes measured with small steps. Matrices use elimination with row swaps, and Jacobi's method for eigenvalues. The bell curve uses Abramowitz and Stegun's formula 26.2.17, good to seven places. Quartiles match Excel's `PERCENTILE.INC`, and the standard deviation matches `STDEV.S`. The tests check them against answers worked out by hand and from published tables.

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

Lessons done, scores and what you type are kept on the device (localStorage, `math-guide`), and never sent.
