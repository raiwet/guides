# Metamorphic Guide

For learning metamorphic rocks, practising them, and doing the sums.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** facies, depth and pressure, what a rock becomes, minerals to look up, heat beside magma, and garnet heat

To name a rock, the [Rock Classifier](https://raiwet.ca/rock-classifier/) does it.

Live at **[raiwet.ca/guides/metamorphic](https://raiwet.ca/guides/metamorphic/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/metamorphic/index.html` | The page, and the Guide |
| `docs/metamorphic/assets/css/style.css` | This guide's own colours |
| `docs/metamorphic/assets/js/metamorphic.js` | What rocks become, the minerals, textures and settings. To add or change one, start here |
| `docs/metamorphic/assets/js/heating.js` | The sums: facies, depth, aluminium silicates and garnet heat |
| `docs/metamorphic/assets/js/figures.js` | The drawings |
| `docs/metamorphic/assets/js/practice.js` | The kinds of practice problem |
| `docs/metamorphic/assets/js/explorers.js` | What you play with in the lessons |
| `docs/metamorphic/assets/js/lessons.js` | The lessons, in order |
| `docs/metamorphic/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock and beds are drawn by `docs/assets/js/rocks.js`, shared by the guides here.

## Where it comes from

- **Andalusite, kyanite and sillimanite:** Holdaway (1971), who has them meet at about 500 °C and 3.8 kilobars. Later work puts it at 4 to 4.5 kilobars and up to 550 °C. The edges are drawn straight.
- **Garnet and biotite:** Ferry and Spear (1978). It ignores calcium and manganese in the garnet, which later versions allow for.
- **The facies map:** simplified from the usual textbook charts, with straight edges, in `heating.js`. The books don't agree on exactly where they go.
- **Minerals in mud:** Barrow's order. The heats are rough middles. A careful study in Tibet found staurolite at 580 °C and sillimanite at 670 (Weller and others, 2013), which fits.
- **Depth:** crust of 2.8 g/cm³, so 1 kilobar is 3.64 km.
- **Melting with water:** round numbers for the granite solidus: 725 °C at 1 kilobar, 650 at 4, 620 at 10.
- **Heat beside magma:** `docs/assets/js/heat.js`, shared with the Igneous Guide.
- **Under the Athabasca Basin:** the Wollaston Group reached amphibolite to granulite facies (Manitoba Geological Survey, PRES2026-14), and monazite gives ages of about 1,816 and 1,812 million years (Saskatchewan Geological Society, 1999).

What each mineral looks like and what it says are general geology, not from one source.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `metamorphic-guide`), and never sent.
