# Deposit Guide

How ore deposits form, what each kind looks like, and where each metal comes from.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with a reason for every wrong answer
- **Look up:** a page for each deposit and commodity, a way to work out what you have from clues, two deposits side by side, and the metal in a deposit

Live at **[raiwet.ca/guides/deposit](https://raiwet.ca/guides/deposit/)**.

Links to one page: `?deposit=unconformity` (an id, or part of a name) and `?commodity=copper`.

## Files

| File | What it is |
| --- | --- |
| `docs/deposit/index.html` | The page, and the Guide |
| `docs/deposit/assets/css/style.css` | This tool's own styles, and the colours of the rocks |
| `docs/deposit/assets/js/deposits.js` | The deposits, commodities and clues. To add or change one, start here |
| `docs/deposit/assets/js/sections.js` | A sketch of each deposit, as a list of shapes |
| `docs/deposit/assets/js/figures.js` | Draws the sketches, and the other drawings |
| `docs/deposit/assets/js/lessons.js` | The lessons, in order |
| `docs/deposit/assets/js/explorers.js` | What you play with in the lessons |
| `docs/deposit/assets/js/practice.js` | The kinds of practice problem |
| `docs/deposit/assets/js/app.js` | The pages to look things up |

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

## What it keeps

Lessons done, scores and what you pick are kept on the device (localStorage, `deposit-guide`), and never sent.
