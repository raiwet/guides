# Commodity Guide

For learning what gets mined and why, how it's sold, and what a mine really gets paid.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** look up 37 commodities, compare two, convert prices, oxides to metal, concentrates, smelter pay, equal grades, and what a project's worth

There are no live prices. You type your own.

Live at **[raiwet.ca/commodity-guide](https://raiwet.ca/commodity-guide/)**, served by GitHub Pages from `docs/`.
`?commodity=copper` opens one straight away.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/commodities.js` | What's known about each one. Update this once a year |
| `docs/assets/js/money.js` | The sums |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where the numbers come from

- **Who mines what:** [USGS Mineral Commodity Summaries 2026](https://doi.org/10.3133/mcs2026), 2025 estimates. A share is the country's number ÷ the world's, rounded. A new one comes out every February.
- **Uranium:** [World Nuclear Association](https://world-nuclear.org/information-library/nuclear-fuel-cycle/mining-of-uranium/world-uranium-mining-production), 2025.
- **Oil:** Energy Institute Statistical Review 2026, all liquids, 2025. **Gas and coal:** the same review's 2024 numbers, rounded.
- **Who refines what:** [IEA Global Critical Minerals Outlook 2026](https://www.iea.org/reports/global-critical-minerals-outlook-2026) for lithium, cobalt, graphite, nickel, copper and rare earths. USGS for aluminum, titanium and steel.
- **Recycling:** [UNEP, Recycling Rates of Metals](https://www.resourcepanel.org/reports/recycling-rates-metals) (2011). "Most" means over half of what's thrown out gets recycled.
- **Critical minerals:** [Canada's list of 34](https://www.canada.ca/en/campaign/critical-minerals-in-canada/critical-minerals-an-opportunity-for-canada.html) (2024), and the final 2025 U.S. list. The U.S. one includes coking coal, but not other coal.
- **Usual smelter terms:** [Queensland's royalty policy on payable metal](https://publications.qld.gov.au/dataset/91077060-4663-47bb-9932-fef6d7bc7d8b/resource/77153781-2e38-4018-b2c4-ca7056c66a70/download/royaltypolicymin1payablemetalrevenueissues.pdf). Treatment and refining charges change every year, and have even gone below zero.
- **Atomic weights:** the standard ones (IUPAC), rounded.

Prices in lessons and problems are made up. So is the market in the price lesson: it's a simple model where new mines take years to answer a jump in demand.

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

Lessons done, scores and what you type are kept on the device (localStorage, `commodity-guide`), and never sent.
