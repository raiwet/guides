# Fossils Guide

For learning fossils, practising them, and working out what you've found.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** name one from what you see, look one up, date a bed from what's in it, extinctions, conodont colours, and what to do if you find one

Live at **[raiwet.ca/guides/fossils](https://raiwet.ca/guides/fossils/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/fossils/index.html` | The page, and the Guide |
| `docs/fossils/assets/css/style.css` | This guide's own colours |
| `docs/fossils/assets/js/record.js` | The fossils, when they lived, extinctions, conodont colours and Saskatchewan’s finds. To add or change one, start here |
| `docs/fossils/assets/js/shapes.js` | The fossils, drawn |
| `docs/fossils/assets/js/figures.js` | The other drawings |
| `docs/fossils/assets/js/practice.js` | The kinds of practice problem |
| `docs/fossils/assets/js/explorers.js` | What you play with in the lessons |
| `docs/fossils/assets/js/lessons.js` | The lessons, in order |
| `docs/fossils/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. The time chart is `docs/assets/js/time.js` and `docs/assets/css/time.css`, shared by the guides here.

## Before relying on it

- **Its notes on the law aren't legal advice.** Rules differ by province, by who owns the land and by the kind of fossil. Ask before collecting.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Ranges:** rounded, from standard references. The first and last known ones move as more are found.
- **Extinctions:** share of kinds lost from Barnosky and others (2011), *Nature*, except the end of the Permian, where Stanley (2016), *PNAS*, brought the usual 96% for sea life down to about 81%.
- **Conodont colours:** Epstein, Epstein and Harris (1977), U.S. Geological Survey.
- **Saskatchewan's finds:** the Royal Saskatchewan Museum and the province's news releases. Big Bert's length is given as anything from 6 to 7.5 m.
- **Tyndall Stone:** Pratt and Young (2023), *Geoscience Canada*.
- **The law:** The Heritage Property Act (Saskatchewan), sections 66 to 67, and the Royal Tyrrell Museum and Government of British Columbia for theirs. This isn't legal advice.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `fossils-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **A new fossil needs an entry in both `record.js` and `shapes.js`,** with the same shape.
- **Check now and then:** fossil law in Saskatchewan, Alberta and BC.
