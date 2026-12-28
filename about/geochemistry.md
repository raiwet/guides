# Geochemistry Guide

For learning geochemistry from the start, practising it, and doing the same sums for real work.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** intercepts, units and minerals, whole rocks, spider plots, how many times normal, alteration, feldspar or mica, gains and losses, clays above uranium, sulphur isotopes, fluid inclusions, lab checks, background, levelling surveys, what travels together, stream samples, gold grains, metal equivalents, nickel tenor, potash and brine, and the words. Notable places covers Saskatchewan, Canada and the world

Live at **[raiwet.ca/guides/geochemistry](https://raiwet.ca/guides/geochemistry/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/geochemistry/index.html` | The page, and the Guide |
| `docs/geochemistry/assets/css/style.css` | This tool's own styles, and the drawings' colours |
| `docs/geochemistry/assets/js/elements.js` | The reference numbers: atomic weights, minerals, rocks, element families, deposits |
| `docs/geochemistry/assets/js/chemistry.js` | The maths, and reading what's pasted |
| `docs/geochemistry/assets/js/sums.js` | More maths: counting atoms, clays, isotopes, salt, equivalents, levelling and patterns |
| `docs/geochemistry/assets/js/places.js` | Places in Saskatchewan, Canada and the world, and what each teaches. `docs/assets/js/cases.js`, shared by the guides, turns them into lessons, problems and a tool |
| `docs/geochemistry/assets/js/facts.js` | What’s looked up: ordinary rock, gold assays, old fluids, Saskatchewan, and the words |
| `docs/geochemistry/assets/js/figures.js` | The drawings. The shared ones are in `learn-parts.js` |
| `docs/geochemistry/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/geochemistry/assets/js/explorers.js` | What you play with in the lessons |
| `docs/geochemistry/assets/js/practice.js` | The kinds of practice problem |
| `docs/geochemistry/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js`, `learn-parts.js` and their styles, on the main site.

## Before relying on it

- **It's for learning and quick checks.** Numbers that go into a public report need a qualified person to stand behind them.

## Where the numbers come from

- **Atomic weights:** IUPAC's standard ones, abridged.
- **Chondrite, primitive mantle, N-MORB and ocean-island basalt:** Sun and McDonough (1989). **Upper continental crust:** Rudnick and Gao (2003), with K, Ti and P worked out from the oxides. They were checked against the copies in pyrolite, a Python library for geochemistry.
- **Alteration index:** Ishikawa and others (1976). **Chlorite index (CCPI)** and the boxes for fresh rock: Large and others (2001), with all iron as FeO. The boxes are AI 20 to 65 with CCPI 15 to 45 for rhyolite, and 40 to 85 for andesite and basalt.
- **Weathering index (CIA):** Nesbitt and Young, with all the CaO, since carbonate isn't known.
- **Gains and losses:** Gresens (1967) in Grant's (1986) form. With more than one element that stayed, it uses the geometric mean of their ratios.
- **Eu/Eu\*:** the geometric mean of Sm and Gd, against chondrite. **Nb/Nb\*:** of Th and La, against primitive mantle.
- **Duplicates:** the average coefficient of variation (Stanley and Lawie, 2007). **Background:** median plus two spreads, with the spread from the median absolute deviation. **Streams:** Hawkes (1976).
- **Pathfinders:** mostly the U.S. Geological Survey's deposit models (Bulletin 1693, Cox and Singer, 1986). Zones are simplified. The rest, such as boron over Athabasca uranium and the lithium pegmatites, is standard exploration practice.
- **Average shale:** PAAS, Taylor and McLennan (1985), from pyrolite. It has no As, Ag, Au or Sb.
- **Lava families:** Ross and Bédard (2009). The limits (Zr/Y 2.8 and 4.5, Th/Yb 0.35 and 0.8, La/Yb 2.6 and 5.3) are from memory of the paper, not checked against it. **Names from Zr/TiO₂ and Nb/Y:** after Winchester and Floyd (1977) and Pearce (1996), kept broad because the lines were drawn by eye. The cut-offs in the tool (0.01, 0.03, 0.06) are this guide’s own rounding.
- **Sulphur isotopes:** Ohmoto and Rye (1979), as given in Seal (2006), whose worked example is in the tests. **Salt from melting ice:** Bodnar (1993).
- **Nickel tenor:** Kerr (2001), with 35.7% sulphur. **Metal equivalents:** price times recovery, as the CIM Magazine’s 43-101 column sets it out.
- **Clays in Athabasca sandstone:** simple formulas, taken in the order dravite, illite, sudoite, kaolin. Ordinary sandstone is from a 2021 Canadian Mineralogist paper on more than 20,000 analyses. McArthur River’s halo is from a Memorial University thesis, and Phoenix’s from two Ottawa ones.
- **Gold grain shapes:** DiLabio (1991), with distances from the Nova Scotia and Minnesota surveys. Flin Flon’s numbers are from a study of weathered till there.
- **Lake sediments:** the Geological Survey of Canada’s open files. **Spruce twigs:** Dunn (1981, 1982). **Duperow lithium:** talks given in 2024. **Bromine:** Schwerdtner (1964) and the U.S. Geological Survey.
- **What a mill adds:** tests with pure quartz at São Paulo. **Portable XRF:** the CAMIRO project (Hall and others, 2014).
- **Molybdenum in shale (25 and 100 ppm):** Scott and Lyons (2012), from memory of the paper, not checked against it.
- **Correlation:** Spearman’s ranks, and principal components of the correlations between logs. Checked against numpy.
- **What dissolves in what:** the commercial labs' own notes on aqua regia, four-acid and fusion.

The rules of thumb that aren't from one source are this tool's own: how steep counts as steep, and when a blank fails (five times the limit). Practice problems use made-up samples.

### Canada and the world

- **National surveys:** [Natural Resources Canada](https://bac-lac.wayback.archive-it.org/web/20061102121042/http://gsc.nrcan.gc.ca/geochem/ngr/index_e.php), as of 2006. More has been sampled since.
- **Giant Mine:** the federal [remediation project](https://www.rcaanc-cirnac.gc.ca/eng/1100100027413). The cost ($4.38 billion) is the 2022 estimate: check it now and then.
- **White Gold:** the Yukon Geological Survey, and Petroleum News's reports from 2008 to 2010. **Bre-X:** The Northern Miner, 1997, on Strathcona's report. **Oklo:** the [IAEA](https://iaea.org/node/51357) and Scientific American (Meshik, 2005).
- **From general knowledge, not one source:** the rest, including Outokumpu, Escondida, Gubbio, the Huronian and the surveys of Europe, China and Australia.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `geochemistry-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Copy this one when a tool takes pasted tables of assays.** `Chemistry.samples` reads the table and its units (`Au_ppb`, or a row of units), and gives back ppm, or percent for oxides. For a plain table, use the shared `table.js`.
- **The QA/QC Guide has the full story on standards, blanks and duplicates.** This one keeps a short lesson and tool, and links to it.
