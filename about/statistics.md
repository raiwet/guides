# Statistics Guide

For learning statistics, practising it, and running it on your own numbers.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** a list and how sure its average is, two groups, counts, a line through points, how many samples, chances from the common curves, positive tests, and pairs of assays

Live at **[raiwet.ca/guides/statistics](https://raiwet.ca/guides/statistics/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/statistics/index.html` | The page, and the Guide |
| `docs/statistics/assets/css/style.css` | This guide's own colours |
| `docs/statistics/assets/js/sums.js` | Every sum: averages, curves, tests, intervals, lines and sample sizes |
| `docs/statistics/assets/js/figures.js` | The drawings |
| `docs/statistics/assets/js/practice.js` | The kinds of practice problem |
| `docs/statistics/assets/js/explorers.js` | What you play with in the lessons |
| `docs/statistics/assets/js/lessons.js` | The lessons, in order |
| `docs/statistics/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. 

## Before relying on it

- **It can't tell if a test suits your data,** or if the sample was fair. A small p-value doesn't make a result big or useful.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Distributions:** the normal, t, chi-squared, binomial and Poisson are worked out from their formulas (Lanczos's gamma, and continued fractions for the incomplete gamma and beta). The tests check them against printed tables.
- **Compare two groups:** Welch's t-test (1947). Checked against Student's sleep data (1908).
- **Shares:** Wilson's interval (1927).
- **Lines:** least squares. Checked against Anscombe's quartet (1973).
- **Contingency table:** Pearson's chi-squared, with no correction. The tool warns when expected counts are under 5.
- **Pairs of assays:** half the absolute relative difference (HARD), and the root-mean-square coefficient of variation, as used in assay quality control.
- **Lognormal averages:** the plain formula, e^(mean of logs + variance of logs / 2). It's jumpy with few samples, and the tool says so.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `statistics-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Every sum is in `sums.js`,** tested against printed tables and famous data sets. A new one needs the same.
