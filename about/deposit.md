# Deposit Guide

How ore deposits form, what each kind looks like, and where each metal comes from.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with a reason for every wrong answer
- **Look up:** a page for each deposit and commodity, a way to work out what you have from clues, two deposits side by side, and the metal in a deposit

Live at **[raiwet.ca/deposit-guide](https://raiwet.ca/deposit-guide/)**, served by GitHub Pages from `docs/`.

Links to one page: `?deposit=unconformity` (an id, or part of a name) and `?commodity=copper`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own styles, and the colours of the rocks |
| `docs/assets/js/deposits.js` | The deposits, commodities and clues. To add or change one, start here |
| `docs/assets/js/sections.js` | A sketch of each deposit, as a list of shapes |
| `docs/assets/js/figures.js` | Draws the sketches, and the other drawings |
| `docs/assets/js/lessons.js` | The lessons, in order |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/app.js` | The pages to look things up |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js` and `learn.css`, on the main site. Minerals link to the Mineral Identifier by name, so use the names it has.

## Where it comes from

- **Sizes, grades, settings and guides for most types:** *Canadian Mineral Deposit Types: A Geological Synopsis*, Geological Survey of Canada, Economic Geology Report 36 (1984).
- **Porphyry copper's middle values** (240 Mt, 0.44% copper): USGS Open-File Reports 2005-1060 and 2008-1155.
- **Epithermal veins:** the range of deposits listed in USGS Open-File Report 93-280.
- **Lithium pegmatites** (middle values 21.2 Mt and 1.12% Li2O): USGS grade and tonnage data, 2026. The model: USGS Open-File Report 2013-1008.
- **Which metals go with which deposit:** USGS Bulletin 1693 (Cox and Singer, 1986).
- **Ordinary rock:** upper continental crust, Rudnick and Gao (2003). Rare earths are the total with yttrium.
- **Saskatchewan's deposits:** the province's Mineral Deposits Index and resource map.
- **IOCG, laterite, brine and diamond grades** are general ranges from standard texts, not from one source.

The Report 36 figures are from 1984, and newer mines work on lower grades. The lists of clues, and how they're weighed in What is it?, are this tool's own judgement. The sketches are simplified, not to scale, and not any one place.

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

Lessons done, scores and what you pick are kept on the device (localStorage, `deposit-guide`), and never sent.
