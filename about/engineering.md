# Engineering Guide

For learning how engineers think and work, from the start.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** beams, stress and safety, columns, gears, pipes, wires, and heat loss

Live at **[raiwet.ca/guides/engineering](https://raiwet.ca/guides/engineering/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/engineering/index.html` | The page, and the Guide |
| `docs/engineering/assets/css/style.css` | This guide's own colours |
| `docs/engineering/assets/js/strength.js` | The sums: beams, stress, columns, gears, pipes, wires, heat and soil |
| `docs/engineering/assets/js/things.js` | What materials are like, and what went wrong at famous failures |
| `docs/engineering/assets/js/figures.js` | The drawings |
| `docs/engineering/assets/js/practice.js` | The kinds of practice problem |
| `docs/engineering/assets/js/explorers.js` | What you play with in the lessons |
| `docs/engineering/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/engineering/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **Never build from it.** The tools are for learning and rough checks. A real design also covers codes, connections, sideways loads, wear, fire, and what happens if one part fails.
- **Anything people could be hurt by needs a professional engineer.**

## Where it comes from

- **The sums** are standard: beams by simple statics and Euler and Bernoulli's bending, columns by Euler with a limit at yield, pipes by Darcy and Weisbach with Swamee and Jain's friction factor, footings by Terzaghi. The tests check them against published cases and by adding up small pieces.
- **Materials:** typical handbook values, rounded, written from general knowledge and not looked up one by one.
- **Copper wire resistance:** 0.0175 ohms for a metre of 1 mm² wire, at 20 °C, and the sizes of American wire gauge from its own formula.
- **Failures** (Quebec Bridge, Tacoma Narrows, Hyatt Regency, Challenger and others): the widely known accounts, written from general knowledge, not looked up one by one.
- **Who can call themselves an engineer:** in Saskatchewan, *The Engineering and Geoscience Professions Act*, run by APEGS.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `engineering-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its tools are for learning and rough checks, never for real design,** and each says so. Keep that.
