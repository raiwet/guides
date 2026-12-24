# Physics Guide

For learning physics from the start, practising it, and doing the same sums for real.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** motion, throwing, slopes, pressure and floating, waves and light, circuits, and half-lives

Live at **[raiwet.ca/physics-guide](https://raiwet.ca/physics-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/substances.js` | The reference numbers: densities, heats, refractive indexes, half-lives and kinds of light |
| `docs/assets/js/laws.js` | The physics |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where the numbers come from

- **Constants:** the speed of light, Planck's constant and the electron's charge are the exact values that define the SI. Gravity is 9.81 m/s².
- **Densities, specific heats, latent heats, refractive indexes and the speed of sound:** ordinary handbook values near room temperature, rounded. Water: 4.18 kJ/kg/°C, 334 kJ/kg to melt and 2,257 to boil.
- **Half-lives:** evaluated nuclear data, rounded. Carbon-14 is 5,700 years (older books say 5,730).
- **Borders between kinds of light** are customary, and vary from book to book.

The friction coefficients in the tool are rough guides. The shape of the hill in the energy lesson, and the cart sizes, are made up.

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

Lessons done, scores and what you type are kept on the device (localStorage, `physics-guide`), and never sent.
