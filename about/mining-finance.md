# Mining Finance Guide

For geologists learning how exploration and mines get paid for, practising it, and doing the sums.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** the words, each stage and its money, one financing, several rounds, warrants, flow-through after tax, how long the cash lasts, what a company's valued at, and joint venture dilution

Live at **[raiwet.ca/guides/mining-finance](https://raiwet.ca/guides/mining-finance/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/mining-finance/index.html` | The page, and the Guide |
| `docs/mining-finance/assets/css/style.css` | This guide's own colours |
| `docs/mining-finance/assets/js/finance.js` | The words, the stages, the ways to raise money, who’s involved, and every rule with a date on it. To change one, start here |
| `docs/mining-finance/assets/js/deals.js` | The sums: financings, rounds, warrants, flow-through, runway, value and joint ventures |
| `docs/mining-finance/assets/js/figures.js` | The drawings |
| `docs/mining-finance/assets/js/practice.js` | The kinds of practice problem |
| `docs/mining-finance/assets/js/explorers.js` | What you play with in the lessons |
| `docs/mining-finance/assets/js/lessons.js` | The lessons, in order |
| `docs/mining-finance/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. 

## Before relying on it

- **It isn't legal, tax or investment advice,** and doesn't say if any deal is good. Before you sign, buy, sell or publish anything, ask a securities lawyer, an accountant or the exchange.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Selling shares without a prospectus:** National Instrument 45-106. Accredited investors, and family, friends and business associates.
- **Listed issuer financing exemption (LIFE):** $25 million, or 20% of the market value up to $50 million, in 12 months, under Coordinated Blanket Order 45-935 (May 2025). Regulators proposed in July 2026 to make it permanent.
- **TSX Venture pricing:** Policy 1.1, discounts of 25%, 20% and 15%, and a floor of $0.05. Policy 4.1 for placements, and 2.4 for capital pool companies.
- **Flow-through sums:** PDAC's method. The provincial credit comes off before the federal one is worked out, and credits are taxed as income the next year. Tax is at the top rate for each province.
- **Federal credits:** 15% and 30%, for agreements up to March 31, 2027. The 2026 federal budget (November 5, 2026) proposed March 31, 2032.
- **Saskatchewan:** 30% mineral exploration tax credit, and the Targeted Mineral Exploration Incentive.
- **Semi-annual reports:** a pilot for venture companies, Coordinated Blanket Order 51-933 (March 2026).
- **Early warning and bids:** 10%, 20%, 105 days and more than 50%, National Instrument 62-104.

## Keeping it current

These change. Look them up before changing them; don't go from memory.

- The end dates of the two federal credits, and whether the 2032 extension has become law
- The federal proposals on development expense (September 15, 2026) and on what counts as exploration expense
- The list of critical minerals that get 30%
- Top tax rates by province (`PROVINCES` in `finance.js`), and the provincial credits
- The new version of National Instrument 43-101, proposed in June 2025
- The LIFE limits, and the semi-annual reporting pilot
- Saskatchewan's exploration incentive and its caps

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `mining-finance-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It explains, and never advises.** No real company is called good or bad to buy, and a proposed law is called proposed until it passes.
- **Its rules change often:** the federal flow-through credits (to March 31, 2027, with 2032 proposed), top tax rates, the LIFE limits and the new NI 43-101.
- **What a mine gets paid, and net present value, stay in the Commodity Guide.**
