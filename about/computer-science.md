# Computer Science Guide

For learning computer science from the start, practising it, and working things out.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** numbers in binary and hex, bits, the bytes in some text, file sizes and times, sorting, how work grows, and how long a password would last

Live at **[raiwet.ca/cs-guide](https://raiwet.ca/cs-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/bits.js` | How things are stored: numbers, letters, colours, gates and file sizes |
| `docs/assets/js/steps.js` | Algorithms, a step at a time: sorting, searching, routes, hashes, ciphers and learning |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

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

Lessons done, scores and what you type are kept on the device (localStorage, `cs-guide`), and never sent.
