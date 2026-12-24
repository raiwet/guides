# Glacial Guide

For learning to read glacial deposits. It asks whether a deposit is sorted or a mix, goes through what to look at, weighs the clues for how it formed, and turns them into a facies code and a written description. There are practice cases, and a page on what lies under Saskatchewan. A mix can be till, a debris flow or dropstone mud. A sorted deposit can be a river, a lake bed, or a delta or beach, with or without ice nearby.

It was called Till Guide until 2026-12-24.

Live at **[raiwet.ca/glacial-guide](https://raiwet.ca/glacial-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own styles, and the drawings' colours |
| `docs/assets/js/sorted.js` | The same as `clues.js`, for sorted deposits |
| `docs/assets/js/clues.js` | For mixes, and what both share: the features, what each choice means and how much it counts, the code and the written description. To change a clue, start here |
| `docs/assets/js/drawings.js` | The drawings, made from shapes |
| `docs/assets/js/cases.js` | The practice cases. All made up |
| `docs/assets/js/saskatchewan.js` | The layers under Saskatchewan, and their carbonate |
| `docs/assets/js/app.js` | The page itself |
| `docs/assets/svg/icon.svg`, `docs/assets/png/icon.png` | Its icon (the PNG is for home screens) |

## Where the clues come from

- **Facies codes:** Eyles, Eyles and Miall (1983), *Sedimentology*. The endings and the 10% line for "stratified" are as listed in Vancouver Island University's glacial till notes. The laminated and pavement letters are from AntarcticGlaciers.org.
- **What till under ice looks like:** the same two, and Evans and others (2006), *Earth-Science Reviews*, on why lodgement and deformation till are now lumped together.
- **Debris flows and melt-out till:** Lawson (1981), *Annals of Glaciology*, on the Matanuska Glacier: flows have poor or no fabric, and melt-out till usually has a good one.
- **Dropstone mud:** Domack and Lawson (1985), *Journal of Geology*, on ice-rafted diamicton at Whidbey Island: nearly random fabric, shells in place and lower density.
- **Why some clues count for little:** Rappol (1985) and Bennett and others (1999) found that fabric doesn't clearly separate tills from debris flows. Kluiving and others (1999) say density and layering aren't critical for telling deposits under ice from those under water.

- **Sorted deposits:** codes from Miall (1978) and the longer list on AntarcticGlaciers.org. The clues are standard sedimentology, checked against Vancouver Island University's notes on glacial lakes, *Physical Geology* (Earle), and the British Geological Survey on collapse in ice-contact deposits.
- **Varves:** Tufts University's varve project, and studies warning that surges leave similar pairs.
- **Regina:** a stratigraphic study of the Regina Basin (Bulletin of Canadian Petroleum Geology, 1965 volume 13), the Encyclopedia of Saskatchewan, and the Geological Survey of Canada's Geoscape Southern Saskatchewan. The map that can't split river from glacial river deposits is USGS I-1420 (NM-13).

- **Saskatchewan:** names, order and ages from Christiansen (1992), *Canadian Journal of Earth Sciences* 29, 1767–1778. Descriptions from the Water Security Agency's hydrogeology reports for the Saskatoon (73B) and Wynyard areas. Average carbonate for the Battleford (552 samples), Floral (1,855), Saskatoon Group (2,407) and Warman (561) is from a table in J. S. Powell's thesis on the Bearpaw Shale (Queen's University). The Sutherland Group's 19 ± 8 is from a 2021 paper on clay tills in *Geosciences* 11, 427. No numbers were found for the Dundurn or Mennon, so those are in words. Pure limestone's 224 is worked out: 1 g of CaCO₃ gives 0.00999 mol of CO₂, at 22.4 L per mol.

Several of these were read as abstracts or summaries, not in full.

**The weights (strong, fair, weak) are this tool's own judgement.** They aren't from any published scale.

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

- `/projects/assets/css/2026-12-23/`: `tool.css` (the base look), `popup.css` (the Guide pop-up) and `scroll.css` (scroll bars)
- `/projects/assets/js/2026-12-23/`: `look.js`, `remember.js`, `choices.js`, `pin.js`, `guide.js`, `popup.js`, `install.js` and `store.js`

To move it to a newer release, change `2026-12-23` in `docs/index.html` and `docs/sw.js`, and check
the tool still looks and works right. Details are in the main site's `docs/projects/assets/README.md`.

What you pick is kept until the tab is closed, and never sent.
