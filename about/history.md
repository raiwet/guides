# History Guide

For learning world history from the start, practising it, and working out dates.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** years between, what else was going on, days of the week and old calendars, radiocarbon, and world population

Live at **[raiwet.ca/guides/history](https://raiwet.ca/guides/history/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/history/index.html` | The page, and the Guide |
| `docs/history/assets/css/style.css` | This tool's own colours |
| `docs/history/assets/js/past.js` | The events, empires and populations. The sums for years, calendars and radiocarbon are in `docs/assets/js/years.js`, shared with the Ancient Civilizations Guide |
| `docs/history/assets/js/figures.js` | The drawings |
| `docs/history/assets/js/practice.js` | The kinds of practice problem |
| `docs/history/assets/js/explorers.js` | What you play with in the lessons |
| `docs/history/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/history/assets/js/app.js` | The tools |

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

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `history-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Copy this one for a subject that's mostly facts and ideas:** the facts are in one file that the lessons, problems and tools all read, and most kinds of problem are a list of questions given to `Problems.asked`.
- **It doesn't take sides.** Each view gets the best case its own supporters would make, then the usual worry about it.
