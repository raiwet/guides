# Philosophy Guide

For learning philosophy from the start, practising it, and thinking things through.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** looking up thinkers, who was alive at the same time, looking at a hard choice five ways, and laying out an argument

Live at **[raiwet.ca/philosophy-guide](https://raiwet.ca/philosophy-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/thinkers.js` | The philosophers, their dates, ideas and books, and the five ways to look at a choice |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where it comes from

- **Ideas, dates and books:** as they're usually taught. Most of this was written from general knowledge, and not looked up one by one, so check anything you mean to rely on. The *Stanford Encyclopedia of Philosophy* (free online) is the place to do it. Ideas are paraphrased, and only a few well-known phrases are quoted.
- **Old dates:** rounded. The Buddha's follow the later dating that most scholars now use.
- **The trolley:** Philippa Foot (1967) and Judith Jarvis Thomson (1976 and 1985).
- **Most philosophers lean to compatibilism:** the PhilPapers survey of 2020.
- **The flute:** Amartya Sen, *The Idea of Justice* (2009).
- **The gift, the societies and the five lenses:** made up for this guide, to show the ideas.

It's meant to be fair to every view. If something isn't, that's a mistake to fix.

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

Lessons done, scores and what you type are kept on the device (localStorage, `philosophy-guide`), and never sent.
