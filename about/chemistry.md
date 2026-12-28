# Chemistry Guide

For learning chemistry from the start, practising it, and doing the same sums for real.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** weighing a formula, balancing a reaction, pH, solutions, gases, and looking up an element

Live at **[raiwet.ca/guides/chemistry](https://raiwet.ca/guides/chemistry/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/chemistry/index.html` | The page, and the Guide |
| `docs/chemistry/assets/css/style.css` | This tool's own colours |
| `docs/chemistry/assets/js/elements.js` | The reference numbers: elements, metals, acids, ions and what dissolves |
| `docs/chemistry/assets/js/reactions.js` | The chemistry, and what reads a typed formula |
| `docs/chemistry/assets/js/figures.js` | The drawings |
| `docs/chemistry/assets/js/practice.js` | The kinds of practice problem |
| `docs/chemistry/assets/js/explorers.js` | What you play with in the lessons |
| `docs/chemistry/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/chemistry/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **It's for learning, not a lab manual.** Follow a chemical's safety data sheet, and don't try a reaction because it balances here.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where the numbers come from

- **Masses and electronegativity:** IUPAC standard atomic weights, and the Pauling scale as the CRC Handbook lists it (some tables differ: gold is 2.4 here and 2.54 in others). Taken from the [mendeleev](https://github.com/lmmentel/mendeleev) package (1.4.0). The masses are checked against the separate `periodictable` package. Elements with no stable form show the mass of one isotope.
- **Metals' voltages:** standard reduction potentials at 25 °C. **Acids:** K at 25 °C (acetic 1.75 × 10⁻⁵, carbonic 4.45 × 10⁻⁷, hydrofluoric 6.8 × 10⁻⁴, ammonia 1.77 × 10⁻⁵).
- **Solubility of halite, sylvite and nitre, and boiling points of the alkanes:** ordinary handbook values.
- **The cut-offs between bonds** (0.5 and 1.8) are a rule of thumb. Books differ.

The reaction in the lesson on speed is made up, with a hill of 100 kJ/mol, or 75 with a catalyst.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `chemistry-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **`reactions.js` reads a chemical formula and balances reactions.** Copy it if another guide needs that.
