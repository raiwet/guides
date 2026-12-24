# Canada Guide

For learning about Canada from the start, practising it, and looking things up.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** provinces and territories, rankings, distances, prime ministers, who can govern, and changing the constitution

Live at **[raiwet.ca/canada-guide](https://raiwet.ca/canada-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/facts.js` | The facts: provinces, cities, prime ministers, events, powers and elections |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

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

Check these about once a year, in `docs/assets/js/`: `LEADERS` and `PLACES` in `facts.js`, the Governor General and the July population in `lessons.js`, and the trade shares in `explorers.js`. The 2026 census results start coming out in 2027.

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

Lessons done, scores and what you type are kept on the device (localStorage, `canada-guide`), and never sent.
