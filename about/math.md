# Math Guide

For learning math from the start, practising it, and doing the same sums for real.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** percents, equations, triangles, growth, a list of numbers, graphs, derivatives, and matrices

Live at **[raiwet.ca/guides/math](https://raiwet.ca/guides/math/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/math/index.html` | The page, and the Guide |
| `docs/math/assets/css/style.css` | This tool's own colours |
| `docs/math/assets/js/symbols.js` | Finds derivatives with algebra, and writes them out |
| `docs/math/assets/js/maths.js` | The maths, and what reads a typed formula |
| `docs/math/assets/js/matrices.js` | Matrices: solving, inverses, rank and eigenvalues |
| `docs/math/assets/js/figures.js` | The drawings |
| `docs/math/assets/js/practice.js` | The kinds of practice problem |
| `docs/math/assets/js/explorers.js` | What you play with in the lessons |
| `docs/math/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/math/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where the sums come from

Everything is standard school and first-year math. Derivatives are found with algebra (`symbols.js`), and checked in the tests against slopes measured with small steps. Matrices use elimination with row swaps, and Jacobi's method for eigenvalues. The bell curve uses Abramowitz and Stegun's formula 26.2.17, good to seven places. Quartiles match Excel's `PERCENTILE.INC`, and the standard deviation matches `STDEV.S`. The tests check them against answers worked out by hand and from published tables.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `math-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **`maths.js` reads a typed formula,** `symbols.js` finds derivatives and writes them out, and `matrices.js` solves and inverts matrices. Copy those if another guide needs them.
- **It's a good one to copy for a new guide with sums.**
