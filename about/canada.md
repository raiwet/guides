# Canada Guide

For learning about Canada from the start, practising it, and looking things up.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** provinces and territories, rankings, distances, prime ministers, who can govern, and changing the constitution

Live at **[raiwet.ca/guides/canada](https://raiwet.ca/guides/canada/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/canada/index.html` | The page, and the Guide |
| `docs/canada/assets/css/style.css` | This tool's own colours |
| `docs/canada/assets/js/facts.js` | The facts: provinces, cities, prime ministers, events, powers and elections |
| `docs/canada/assets/js/figures.js` | The drawings |
| `docs/canada/assets/js/practice.js` | The kinds of practice problem |
| `docs/canada/assets/js/explorers.js` | What you play with in the lessons |
| `docs/canada/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/canada/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **It isn't legal advice,** or an official guide for the citizenship test.

## Where the facts come from

Looked up in December 2026: population, area, the 2025 election, the Governor General, the clock changes, Alberta's vote, languages in Nunavut, the Indigenous population, and trade. The rest was written from general knowledge, and the sources named here are where to check it.

- **Population:** 2021 Census of Population, Statistics Canada. The total on July 1, 2026 is from The Daily, September 23, 2026.
- **Area:** land and freshwater area, Canada Year Book, Statistics Canada.
- **Seats:** the 2022 redistribution, used since the 2025 election. Senate seats are set by the constitution.
- **Elections:** Elections Canada's results for 2015, 2021 and 2025.
- **Prime ministers:** the Library of Parliament keeps the official list. This one goes up to December 2026.
- **Weather:** Canadian Climate Normals 1981–2010, Environment and Climate Change Canada, rounded to a degree.
- **Clocks:** the 2026 changes are from the governments of B.C. and Alberta, and news reports.
- **Governor General:** Louise Arbour, since June 8, 2026 (Senate of Canada).
- **Alberta's vote:** October 19, 2026. About 75% to 25%.
- **Residential schools:** the Truth and Reconciliation Commission's final report (2015), and the National Centre for Truth and Reconciliation.
- **Trade and the economy:** Statistics Canada and Global Affairs Canada, 2025 and 2026, rounded.

## Keeping it current

Check these about once a year, in `docs/canada/assets/js/`: `LEADERS` and `PLACES` in `facts.js`, the Governor General and the July population in `lessons.js`, and the trade shares in `explorers.js`. The 2026 census results start coming out in 2027.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `canada-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It doesn't take sides.** Each view gets the best case its own supporters would make, then the usual worry about it.
- **Facts that change carry a date.** Look them up before changing them; don't go from memory. The 2026 census comes out in 2027.
