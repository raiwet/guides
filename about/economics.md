# Economics Guide

For learning economics from the start: how people, businesses and countries choose, trade and get by.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** where a market settles, how much buyers react, prices through the years, who should make what, loans and savings, and how evenly income is shared

Live at **[raiwet.ca/guides/economics](https://raiwet.ca/guides/economics/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/economics/index.html` | The page, and the Guide |
| `docs/economics/assets/css/style.css` | This guide's own colours |
| `docs/economics/assets/js/sums.js` | The sums: markets, elasticity, inflation, trade, loans and how evenly things are shared |
| `docs/economics/assets/js/facts.js` | The numbers for Canada, with their dates, and the big events and schools of thought |
| `docs/economics/assets/js/figures.js` | The drawings |
| `docs/economics/assets/js/practice.js` | The kinds of practice problem |
| `docs/economics/assets/js/explorers.js` | What you play with in the lessons |
| `docs/economics/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/economics/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **It isn't advice.** For your own money, talk to someone qualified who has to act in your interest.

## Where it comes from

- **Looked up December 2026, in `facts.js`:** the Bank of Canada's rate (2.75%, December 9, 2026), inflation (2.4% in the year to November 2026, 3.1% in October), unemployment (6.4% in November 2026) and growth (2.2% a year in the third quarter of 2026), from the Bank of Canada, Statistics Canada, and news reports of their releases.
- **Older numbers** (the Depression, the 1981 interest rate peak, 2008, 2020) are rounded, and were written from general knowledge, not looked up one by one.
- **The rest** is standard first-year economics. The tests check the sums against worked examples and against each other.

## Keeping it current

- **`NOW` in `facts.js`:** the four numbers above. The Bank of Canada decides on its rate eight times a year. Next: January 27, 2027. Inflation comes out monthly.
- **Don't go from memory.** Look them up, and change the date beside each.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `economics-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **The current numbers (interest rate, inflation, jobs) are in `Facts.NOW`,** dated December 2026. Update them together, with the date.
