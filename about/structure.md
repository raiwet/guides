# Structure Guide

For learning structural geology from the start, practising it, and doing the same sums for real work.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** stereonet, core angles, planning a hole, two planes, apparent dip, rake, and three points

Live at **[raiwet.ca/guides/structure](https://raiwet.ca/guides/structure/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/structure/index.html` | The page, and the Guide |
| `docs/structure/assets/css/style.css` | This tool's own styles, and the drawings' colours |
| `docs/assets/js/geometry.js` | The maths of planes, lines and core. Shared with the Drill Planning and Targeting Guide |
| `docs/structure/assets/js/figures.js` | The drawings: block, stereonet, core, drill hole, folds, faults, shear zones and more |
| `docs/structure/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/structure/assets/js/explorers.js` | What you play with in the lessons |
| `docs/structure/assets/js/practice.js` | The kinds of practice problem |
| `docs/structure/assets/js/app.js` | The tools, and turning the block |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js` and `learn.css`, on the main site.

## How it's checked

- **Core angles** follow Holcombe's *Oriented core procedures* and Marjoribanks: beta is clockwise, looking down the hole, from the bottom of the core to the down-hole end of the ellipse. They match the worked example in the structr package for R (hole 225/45, alpha 60, beta 320 gives 70/025), Marjoribanks' example (54/094, read off a net by hand, to within a degree), and his rules for beta 0 and 180.
- **Intersections, rakes, poles, fold axes and averages** match mplstereonet, a separate Python library.
- **Apparent dip, thickness and three points** match sums done by hand.
- **The errors to expect in oriented core** (about 12 degrees in HQ and 16 in NQ) are Holcombe's.

- **Foliation in a shear zone** lies where simple shear puts it: strain = 2 / tan(2 × angle). The cleavage rule, the noses of plunging folds and the bends that open are drawn from their geometry, and the tests check that the words agree.

The lessons are standard structural geology, in this tool's own words. When a set of planes counts as a cluster or a fold is this tool's own judgement (`summary` in `geometry.js`).

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `structure-guide`), and never sent.
