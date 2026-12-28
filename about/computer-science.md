# Computer Science Guide

For learning computer science from the start, practising it, and working things out.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** numbers in binary and hex, bits, the bytes in some text, file sizes and times, sorting, how work grows, and how long a password would last

Live at **[raiwet.ca/guides/computer-science](https://raiwet.ca/guides/computer-science/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/computer-science/index.html` | The page, and the Guide |
| `docs/computer-science/assets/css/style.css` | This tool's own colours |
| `docs/computer-science/assets/js/bits.js` | How things are stored: numbers, letters, colours, gates and file sizes |
| `docs/computer-science/assets/js/steps.js` | Algorithms, a step at a time: sorting, searching, routes, hashes, ciphers and learning |
| `docs/computer-science/assets/js/figures.js` | The drawings |
| `docs/computer-science/assets/js/practice.js` | The kinds of practice problem |
| `docs/computer-science/assets/js/explorers.js` | What you play with in the lessons |
| `docs/computer-science/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/computer-science/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where the numbers come from

The tests check the sums. The history, waiting times and distances were written from general knowledge, and not looked up.

- **Letters:** worked out by the rules of UTF-8 (RFC 3629). The tests check it against Node's own.
- **Decimals:** worked out from the bits of a 64-bit number (IEEE 754), in full.
- **Waiting times:** about 0.3 ns for a step, 100 ns for memory, 0.1 ms for a fast drive, 10 ms for a spinning one and 150 ms across an ocean. Rounded, and it varies.
- **Passwords:** half of all the possibilities, divided by guesses a second. The words are from a list of 7,776, like the one for five dice.
- **The hash in the lessons:** FNV-1a, a simple one. It's fine for showing the idea, and no good for keeping secrets.
- **Roads:** driving distances between Saskatchewan towns, rounded.
- **The card and view counts, Turing (1936) and Dijkstra (1956, published in 1959):** well-known history.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `cs-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It saves under `cs-guide`,** though its folder is `computer-science`. Don't change that.
