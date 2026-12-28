# Commodity Guide

For learning what gets mined and why, how it's sold, and what a mine really gets paid.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** look up 37 commodities, compare two, unit and oxide conversion, concentration ratio, smelter payment, metal equivalents, project value, mine life, grinding power, mill balance, freight, cost curves, contango, hedging, real prices, sensitivity, supply concentration, rare earth baskets, nuclear fuel, real mines and a glossary

It has 71 lessons in 11 sections, since 2026-12-28 (it had 23). Canada and the world are in it.

There are no live prices. You type your own.

Live at **[raiwet.ca/guides/commodity](https://raiwet.ca/guides/commodity/)**.
`?commodity=copper` opens one straight away.

## Files

| File | What it is |
| --- | --- |
| `docs/commodity/index.html` | The page, and the Guide |
| `docs/commodity/assets/css/style.css` | This tool's own colours |
| `docs/commodity/assets/js/commodities.js` | What's known about each one. Update this once a year |
| `docs/commodity/assets/js/money.js` | The first sums: conversions, mills, smelters and project value |
| `docs/commodity/assets/js/sums.js` | The newer sums: grinding, freight, cost curves, hedging, real prices, nuclear fuel and more |
| `docs/commodity/assets/js/facts.js` | Sets to flip through in the lessons, and the glossary |
| `docs/commodity/assets/js/places.js` | Real mines in Saskatchewan, Canada and the world, and price shocks. `docs/assets/js/cases.js` does the rest |
| `docs/commodity/assets/js/figures.js` | The drawings |
| `docs/commodity/assets/js/practice.js` | The kinds of practice problem |
| `docs/commodity/assets/js/explorers.js` | What you play with in the lessons |
| `docs/commodity/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/commodity/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **It isn't advice on what to buy or sell,** and it leaves out taxes, currency and plenty else.
- **Mine life** (Taylor's rule) is good to about 20%, and often too fast for narrow or deep bodies.
- **Grinding power** uses typical work indexes, and Bond's law gets too low below about 50 microns.
- **Mill balance** is for one product. Two products need more assays.
- **Sensitivity** leaves out taxes, royalties, building time and clean-up, and moves one thing at a time.
- **Hedging** leaves out margin calls.
- **Rare earth basket** prices are for separated oxides. A mine gets much less.
- **Trade rules, tariffs, quotas, smelter charges and project dates** were true in late December 2026, and change fast.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where the numbers come from

- **Who mines what:** [USGS Mineral Commodity Summaries 2026](https://doi.org/10.3133/mcs2026), 2025 estimates. A share is the country's number ÷ the world's, rounded. A new one comes out every February.
- **Uranium:** [World Nuclear Association](https://world-nuclear.org/information-library/nuclear-fuel-cycle/mining-of-uranium/world-uranium-mining-production), 2025.
- **Oil:** Energy Institute Statistical Review 2026, all liquids, 2025. **Gas and coal:** the same review's 2024 numbers, rounded.
- **Who refines what:** [IEA Global Critical Minerals Outlook 2026](https://www.iea.org/reports/global-critical-minerals-outlook-2026) for lithium, cobalt, graphite, nickel, copper and rare earths. USGS for aluminum, titanium and steel.
- **Recycling:** [UNEP, Recycling Rates of Metals](https://www.resourcepanel.org/reports/recycling-rates-metals) (2011). "Most" means over half of what's thrown out gets recycled.
- **Critical minerals:** [Canada's list of 34](https://www.canada.ca/en/campaign/critical-minerals-in-canada/critical-minerals-an-opportunity-for-canada.html) (2024), and the final 2025 U.S. list. The U.S. one includes coking coal, but not other coal.
- **Usual smelter terms:** [Queensland's royalty policy on payable metal](https://publications.qld.gov.au/dataset/91077060-4663-47bb-9932-fef6d7bc7d8b/resource/77153781-2e38-4018-b2c4-ca7056c66a70/download/royaltypolicymin1payablemetalrevenueissues.pdf). Treatment and refining charges change every year, and have even gone below zero.
- **Atomic weights:** the standard ones (IUPAC), rounded.
- **Grinding:** Bond (1952), with typical work indexes from the usual handbooks.
- **Mine life:** Taylor (1977): 6.5 × (million tonnes)^¼ years. Plant cost against size: the six-tenths rule.
- **Concentration of supply:** the Herfindahl-Hirschman index, with the usual cut-offs of 1,500 and 2,500.
- **Real prices:** U.S. Bureau of Labor Statistics, CPI-U, all items, yearly averages. Add a year to `Sums.CPI` each January.
- **Discovery to production, about 16 years:** S&P Global.
- **Totals:** the Government of Saskatchewan for 2025, and Natural Resources Canada for 2024.
- **Jansen:** BHP, January 2026. **McIlvenna Bay:** Eldorado Gold and Natural Resources Canada, 2026.
- **Copper treatment charges below zero:** SMM and Argus, late 2026.
- **China's export controls, DR Congo's cobalt quotas and the U.S. copper tariff:** as reported in December 2026.

Prices in lessons and problems are made up, unless a lesson gives the date. So is the market in the price lesson: it's a simple model where new mines take years to answer a jump in demand.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `commodity-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It never shows a live price.** No free source allows a public page, so people type their own.
- **Producer shares come from the USGS's Mineral Commodity Summaries,** which comes out each February: update them then.
- **It opens by link** (`?commodity=copper`), so don't rename the IDs.
- **What a mine gets paid, and net present value, live here,** not in Mining Finance.
