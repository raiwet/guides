# Physics Guide

For learning physics from the start, practising it, and doing the same sums for real.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** motion, throwing, slopes, pressure and floating, waves and light, circuits, and half-lives

Live at **[raiwet.ca/guides/physics](https://raiwet.ca/guides/physics/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/physics/index.html` | The page, and the Guide |
| `docs/physics/assets/css/style.css` | This tool's own colours |
| `docs/physics/assets/js/substances.js` | The reference numbers: densities, heats, refractive indexes, half-lives and kinds of light |
| `docs/physics/assets/js/laws.js` | The physics |
| `docs/physics/assets/js/figures.js` | The drawings |
| `docs/physics/assets/js/practice.js` | The kinds of practice problem |
| `docs/physics/assets/js/explorers.js` | What you play with in the lessons |
| `docs/physics/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/physics/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **The tools leave things out** (air, bending, heat lost). They're for learning, not for designing anything.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where the numbers come from

- **Constants:** the speed of light, Planck's constant and the electron's charge are the exact values that define the SI. Gravity is 9.81 m/s².
- **Densities, specific heats, latent heats, refractive indexes and the speed of sound:** ordinary handbook values near room temperature, rounded. Water: 4.18 kJ/kg/°C, 334 kJ/kg to melt and 2,257 to boil.
- **Half-lives:** evaluated nuclear data, rounded. Carbon-14 is 5,700 years (older books say 5,730).
- **Borders between kinds of light** are customary, and vary from book to book.

The friction coefficients in the tool are rough guides. The shape of the hill in the energy lesson, and the cart sizes, are made up.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `physics-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.
