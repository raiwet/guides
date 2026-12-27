# Logic Guide

For learning to reason well from the start, practising it, and checking arguments.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** a truth table, an argument checker, whether two statements say the same thing, arguments about groups, and weighing evidence

Live at **[raiwet.ca/guides/logic](https://raiwet.ca/guides/logic/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/logic/index.html` | The page, and the Guide |
| `docs/logic/assets/css/style.css` | This tool's own colours |
| `docs/logic/assets/js/reasoning.js` | Reads statements, makes truth tables, checks arguments and groups, and weighs evidence |
| `docs/logic/assets/js/fallacies.js` | The fallacies, with examples |
| `docs/logic/assets/js/figures.js` | The drawings |
| `docs/logic/assets/js/practice.js` | The kinds of practice problem |
| `docs/logic/assets/js/explorers.js` | What you play with in the lessons |
| `docs/logic/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/logic/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where it comes from

The tests check the logic itself. The stories and studies were written from general knowledge, and not looked up.

- **Statements and tables:** ordinary two-valued logic. Every row is worked out, so nothing is looked up.
- **Venn diagrams:** it tries every way of filling the eight parts of three circles. “All” and “no” don't promise there are any, as in modern logic.
- **Evidence:** Bayes' rule.
- **The card puzzle:** Peter Wason's selection task (1966). The version with beer and ages is from Griggs and Cox (1982).
- **The planes:** Abraham Wald's work on aircraft survival for the US military in 1943. The story is often told more neatly than it happened.
- **Euler's guess about fourth powers:** broken by Noam Elkies, in work from 1986 published in 1988: 2682440⁴ + 15365639⁴ + 18796760⁴ = 20615673⁴. The tests check it.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `logic-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.
