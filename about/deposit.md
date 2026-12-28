# Deposit Guide

How ore deposits form, what each kind looks like, and where each metal comes from.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with a reason for every wrong answer
- **Look up:** a page for each deposit and commodity, a way to work out what you have from clues, two deposits side by side, and tools for alteration, textures, sizes, brine, helium, diamonds and what to drill next

Live at **[raiwet.ca/guides/deposit](https://raiwet.ca/guides/deposit/)**.

Links to one page: `?deposit=unconformity` (an id, or part of a name) and `?commodity=copper`.

## Files

| File | What it is |
| --- | --- |
| `docs/deposit/index.html` | The page, and the Guide |
| `docs/deposit/assets/css/style.css` | This tool's own styles, and the colours of the rocks |
| `docs/deposit/assets/js/deposits.js` | The deposits, commodities and clues. To add or change one, start here |
| `docs/deposit/assets/js/places.js` | Places in Saskatchewan, Canada and the world, and what each teaches. `docs/assets/js/cases.js`, shared by the guides, turns them into lessons, problems and a tool |
| `docs/deposit/assets/js/facts.js` | The kinds within a kind, alteration, textures, typical sizes, Saskatchewan's deposits and the words |
| `docs/deposit/assets/js/sums.js` | The arithmetic |
| `docs/deposit/assets/js/sections.js` | A sketch of each deposit, as a list of shapes |
| `docs/deposit/assets/js/figures.js` | Draws the sketches, and the other drawings |
| `docs/deposit/assets/js/lessons.js` | The lessons, in order |
| `docs/deposit/assets/js/explorers.js` | What you play with in the lessons |
| `docs/deposit/assets/js/practice.js` | The kinds of practice problem |
| `docs/deposit/assets/js/app.js` | The pages to look things up |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js`, `learn-parts.js` and their styles, on the main site. Minerals link to the Mineral Identifier by name, so use the names it has.

## Before relying on it

- **It can't say if there's ore.** The clues, their weights and the advice on where to drill next are its own judgement.

## Where it comes from

- **Sizes, grades, settings and guides for most types:** *Canadian Mineral Deposit Types: A Geological Synopsis*, Geological Survey of Canada, Economic Geology Report 36 (1984).
- **Porphyry copper's middle values** (240 Mt, 0.44% copper): USGS Open-File Reports 2005-1060 and 2008-1155.
- **Epithermal veins:** the range of deposits listed in USGS Open-File Report 93-280.
- **Lithium pegmatites** (middle values 21.2 Mt and 1.12% Li2O): USGS grade and tonnage data, 2026. The model: USGS Open-File Report 2013-1008.
- **Which metals go with which deposit:** USGS Bulletin 1693 (Cox and Singer, 1986).
- **Flake graphite's sizes:** USGS grade and tonnage data for disseminated flake graphite, 2024.
- **Intrusion-related gold:** Hart (2007), in *Mineral Deposits of Canada*. **The three kinds of shallow gold:** Sillitoe and Hedenquist (2003); USGS SIR 2010-5070-Q.
- **The kinds of massive sulphide:** Barrie and Hannington (1999), Galley and others (2007). The example deposits are from general knowledge of the literature.
- **Rare earths:** USGS SIR 2010-5070-J (carbonatite and syenite), Xie and others (2016) and USGS notes on clay (500 to 3,000 ppm).
- **Lithium clay:** Castor and Henry (2020), *Minerals* 10, 68. **Phosphate:** British Columbia deposit profile F07, USGS Bulletin 1693 model 34c.
- **Helium:** Yurkowski (2016) and older work on Swift Current (97% nitrogen, 2% helium). How fast rock makes it: Craig and Lupton (1976).
- **What's happening in Saskatchewan** (checked December 2026, and worth checking again): provincial news of April 2026 (Phoenix, Rook I), Natural Resources Canada, September 2026 (McIlvenna Bay), Canadian Mining Journal, July 2026 (Jansen).
- **Oxide factors** are worked out from atomic weights.
- **Ordinary rock:** upper continental crust, Rudnick and Gao (2003). Rare earths are the total with yttrium.
- **Saskatchewan's deposits:** the province's Mineral Deposits Index and resource map.
- **IOCG, laterite, brine and diamond grades** are general ranges from standard texts, not from one source.

How far each sign reaches, when things formed, where dots sit on the map, and the advice on the next hole are rounded, general knowledge, and not from one source. The Report 36 figures are from 1984, and newer mines work on lower grades. The lists of clues, and how they're weighed in Identify a deposit, are this tool's own judgement. The sketches are simplified, not to scale, and not any one place.

### Canada and the world

- **Mount Polley, Mariana and Brumadinho:** the expert panel on Mount Polley (2015), and UNEP and UNDRR for Brazil.
- **From general knowledge, not one source:** sizes, dates and discovery stories of the other deposits. They're the usual rounded figures. Which mines are open changes: check before relying on it.

## What it keeps

Lessons done, scores and what you pick are kept on the device (localStorage, `deposit-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Copy this one for looking things up:** everything is data in `deposits.js`.
- **A new deposit needs a sketch in `sections.js` too.**
- **Never rename a deposit's ID.** The Geophysics and Mineral Systems Guides and the Geologic Timescale link to them (`?deposit=`).
- **It links to the Mineral Identifier by mineral name** (`?mineral=`), so use the names that tool has.
- **It covers how each commodity gets into the ground.** The Commodity Guide covers what happens after.
