# Chess Guide

For learning chess from the first move, with a simple computer to play against.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** play the computer, replay a game from its moves, look into a position, and ratings

Live at **[raiwet.ca/guides/chess](https://raiwet.ca/guides/chess/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/chess/index.html` | The page, and the Guide |
| `docs/chess/assets/css/style.css` | This guide's own colours |
| `docs/chess/assets/js/rules.js` | The rules: every legal move, check, mate, draws, and reading and writing moves |
| `docs/chess/assets/js/thinker.js` | The computer player: it looks a few moves ahead |
| `docs/chess/assets/js/positions.js` | The positions and openings the lessons use, and the champions |
| `docs/chess/assets/js/figures.js` | The drawings |
| `docs/chess/assets/js/practice.js` | The kinds of practice problem |
| `docs/chess/assets/js/explorers.js` | What you play with in the lessons |
| `docs/chess/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/chess/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where it comes from

- **The rules** are those of FIDE, the world chess body. The tests count every legal move from six well-known positions and compare them with the published counts (perft), the usual way to prove a chess program has the rules right.
- **Every position in the lessons** is played through by the tests: each move has to be legal, and each mate has to be mate.
- **The world champion** (Javokhir Sindarov, December 10, 2026, 7½ to 5½ against Gukesh Dommaraju) and **women's champion** (Ju Wenjun, since 2020, with Vaishali Rameshbabu to challenge her): FIDE and news reports, looked up December 2026.
- **Ratings:** Arpad Elo's formula.
- **History, earlier champions and openings:** general knowledge, not looked up one by one.
- **The pieces** are drawn for this guide, in `figures.js`.

## Keeping it current

- **The women's title match** was still to be played in December 2026. Look up who won, and change `WOMEN` in `positions.js`.
- **The next world championship** is due in 2028.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `chess-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **The tests play through every position** in `positions.js`, so a wrong one fails.
- **The champions change:** look them up.
