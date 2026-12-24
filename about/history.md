# History Guide

For learning world history from the start, practising it, and working out dates.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** years between, what else was going on, days of the week and old calendars, radiocarbon, and world population

Live at **[raiwet.ca/history-guide](https://raiwet.ca/history-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/past.js` | The events, empires and populations, and the sums for years, calendars and radiocarbon |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where it comes from

Most of this was written from general knowledge, and not looked up one by one, so check anything you mean to rely on. The sources named here are where to check.

- **Dates:** the usual ones. Old ones are rounded, and several are argued over (Stonehenge, Hammurabi, the Buddha).
- **World population:** rounded, and close to the History Database of the Global Environment (HYDE) and United Nations estimates.
- **The slave trade:** the SlaveVoyages database: about 12.5 million taken, and 10.7 million who lived through the crossing.
- **The Holocaust and the world wars:** the United States Holocaust Memorial Museum, and figures most historians use.
- **Calendars:** the usual day-number sums for the Julian and Gregorian calendars. The tests check them against known dates and against JavaScript's own.
- **Radiocarbon:** a half-life of 5,730 years. Labs report ages with 5,568, by agreement.
- **The Norse in Newfoundland, 1021:** Kuitems and others, *Nature*, 2021.
- **UN members:** the United Nations.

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

Lessons done, scores and what you type are kept on the device (localStorage, `history-guide`), and never sent.
