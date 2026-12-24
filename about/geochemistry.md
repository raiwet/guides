# Geochemistry Guide

For learning geochemistry from the start, practising it, and doing the same sums for real work.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** intercepts, converting units and minerals, spider plots, alteration, gains and losses, lab checks, and background

Live at **[raiwet.ca/guides/geochemistry](https://raiwet.ca/guides/geochemistry/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/geochemistry/index.html` | The page, and the Guide |
| `docs/geochemistry/assets/css/style.css` | This tool's own styles, and the drawings' colours |
| `docs/geochemistry/assets/js/elements.js` | The reference numbers: atomic weights, minerals, rocks, element families, deposits |
| `docs/geochemistry/assets/js/chemistry.js` | The maths, and reading what's pasted |
| `docs/geochemistry/assets/js/figures.js` | The drawings |
| `docs/geochemistry/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/geochemistry/assets/js/explorers.js` | What you play with in the lessons |
| `docs/geochemistry/assets/js/practice.js` | The kinds of practice problem |
| `docs/geochemistry/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js` and `learn.css`, on the main site.

## Where the numbers come from

- **Atomic weights:** IUPAC's standard ones, abridged.
- **Chondrite, primitive mantle, N-MORB and ocean-island basalt:** Sun and McDonough (1989). **Upper continental crust:** Rudnick and Gao (2003), with K, Ti and P worked out from the oxides. They were checked against the copies in pyrolite, a Python library for geochemistry.
- **Alteration index:** Ishikawa and others (1976). **Chlorite index (CCPI)** and the boxes for fresh rock: Large and others (2001), with all iron as FeO. The boxes are AI 20 to 65 with CCPI 15 to 45 for rhyolite, and 40 to 85 for andesite and basalt.
- **Weathering index (CIA):** Nesbitt and Young, with all the CaO, since carbonate isn't known.
- **Gains and losses:** Gresens (1967) in Grant's (1986) form. With more than one element that stayed, it uses the geometric mean of their ratios.
- **Eu/Eu\*:** the geometric mean of Sm and Gd, against chondrite. **Nb/Nb\*:** of Th and La, against primitive mantle.
- **Duplicates:** the average coefficient of variation (Stanley and Lawie, 2007). **Background:** median plus two spreads, with the spread from the median absolute deviation. **Streams:** Hawkes (1976).
- **Pathfinders:** mostly the U.S. Geological Survey's deposit models (Bulletin 1693, Cox and Singer, 1986). Zones are simplified. The rest, such as boron over Athabasca uranium and the lithium pegmatites, is standard exploration practice.
- **What dissolves in what:** the commercial labs' own notes on aqua regia, four-acid and fusion.

The rules of thumb that aren't from one source are this tool's own: how steep counts as steep, and when a blank fails (five times the limit). Practice problems use made-up samples.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `geochemistry-guide`), and never sent.
