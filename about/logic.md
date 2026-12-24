# Logic Guide

For learning to reason well from the start, practising it, and checking arguments.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** a truth table, an argument checker, whether two statements say the same thing, arguments about groups, and weighing evidence

Live at **[raiwet.ca/logic-guide](https://raiwet.ca/logic-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/reasoning.js` | Reads statements, makes truth tables, checks arguments and groups, and weighs evidence |
| `docs/assets/js/fallacies.js` | The fallacies, with examples |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where it comes from

The tests check the logic itself. The stories and studies were written from general knowledge, and not looked up.

- **Statements and tables:** ordinary two-valued logic. Every row is worked out, so nothing is looked up.
- **Groups:** it tries every way of filling the eight parts of three circles. “All” and “no” don't promise there are any, as in modern logic.
- **Evidence:** Bayes' rule.
- **The card puzzle:** Peter Wason's selection task (1966). The version with beer and ages is from Griggs and Cox (1982).
- **The planes:** Abraham Wald's work on aircraft survival for the US military in 1943. The story is often told more neatly than it happened.
- **Euler's guess about fourth powers:** broken by Noam Elkies, in work from 1986 published in 1988: 2682440⁴ + 15365639⁴ + 18796760⁴ = 20615673⁴. The tests check it.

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

Lessons done, scores and what you type are kept on the device (localStorage, `logic-guide`), and never sent.
