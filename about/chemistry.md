# Chemistry Guide

For learning chemistry from the start, practising it, and doing the same sums for real.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** weighing a formula, balancing a reaction, pH, solutions, gases, and looking up an element

Live at **[raiwet.ca/chemistry-guide](https://raiwet.ca/chemistry-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/elements.js` | The reference numbers: elements, metals, acids, ions and what dissolves |
| `docs/assets/js/reactions.js` | The chemistry, and what reads a typed formula |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where the numbers come from

- **Masses and electronegativity:** IUPAC standard atomic weights, and the Pauling scale as the CRC Handbook lists it (some tables differ: gold is 2.4 here and 2.54 in others). Taken from the [mendeleev](https://github.com/lmmentel/mendeleev) package (1.4.0). The masses are checked against the separate `periodictable` package. Elements with no stable form show the mass of one isotope.
- **Metals' voltages:** standard reduction potentials at 25 °C. **Acids:** K at 25 °C (acetic 1.75 × 10⁻⁵, carbonic 4.45 × 10⁻⁷, hydrofluoric 6.8 × 10⁻⁴, ammonia 1.77 × 10⁻⁵).
- **Solubility of halite, sylvite and nitre, and boiling points of the alkanes:** ordinary handbook values.
- **The cut-offs between bonds** (0.5 and 1.8) are a rule of thumb. Books differ.

The reaction in the lesson on speed is made up, with a hill of 100 kJ/mol, or 75 with a catalyst.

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

Lessons done, scores and what you type are kept on the device (localStorage, `chemistry-guide`), and never sent.
