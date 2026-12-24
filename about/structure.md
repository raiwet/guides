# Structure Guide

For learning structural geology from the start, practising it, and doing the same sums for real work.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** stereonet, core angles, planning a hole, two planes, apparent dip, rake, and three points

Live at **[raiwet.ca/structure-guide](https://raiwet.ca/structure-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own styles, and the drawings' colours |
| `docs/assets/js/geometry.js` | The maths of planes, lines and core |
| `docs/assets/js/figures.js` | The drawings: block, stereonet, core, drill hole, folds, faults, shear zones and more |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/app.js` | The tools, and turning the block |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js` and `learn.css`, on the main site.

## How it's checked

- **Core angles** follow Holcombe's *Oriented core procedures* and Marjoribanks: beta is clockwise, looking down the hole, from the bottom of the core to the down-hole end of the ellipse. They match the worked example in the structr package for R (hole 225/45, alpha 60, beta 320 gives 70/025), Marjoribanks' example (54/094, read off a net by hand, to within a degree), and his rules for beta 0 and 180.
- **Intersections, rakes, poles, fold axes and averages** match mplstereonet, a separate Python library.
- **Apparent dip, thickness and three points** match sums done by hand.
- **The errors to expect in oriented core** (about 12 degrees in HQ and 16 in NQ) are Holcombe's.

- **Foliation in a shear zone** lies where simple shear puts it: strain = 2 / tan(2 × angle). The cleavage rule, the noses of plunging folds and the bends that open are drawn from their geometry, and the tests check that the words agree.

The lessons are standard structural geology, in this tool's own words. When a set of planes counts as a cluster or a fold is this tool's own judgement (`summary` in `geometry.js`).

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

- `/projects/assets/css/2026-12-23/`: `tool.css` (the base look), `popup.css` (the Guide pop-up), `learn.css` (lessons, practice and tools) and `scroll.css` (scroll bars)
- `/projects/assets/js/2026-12-23/`: `look.js`, `remember.js`, `pin.js`, `guide.js`, `popup.js`, `learn.js`, `install.js` and `store.js`

To move it to a newer release, change `2026-12-23` in `docs/index.html` and `docs/sw.js`, and check
the tool still looks and works right. Details are in the main site's `docs/projects/assets/README.md`.

Lessons done, scores and what you type are kept on the device (localStorage, `structure-guide`), and never sent.
