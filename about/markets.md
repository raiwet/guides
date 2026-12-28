# Stocks, Trading and Markets Guide

How markets and trading work, from nothing, for someone in Saskatchewan who knows rocks better than stocks. It explains, and gives both sides where people disagree. It never says what to buy.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** what an order would fill at, what a trade made after costs, how you really did, gains for tax, company ratios, what a price assumes, bonds, margin, selling short, options, how many shares to buy, whether a method's worth doing, what a list of prices shows, and the words

It links to other guides rather than repeating them: accounts and budgets to Personal Finance, financings and juniors to Mining Finance, metal prices to Commodity, disclosure to Reporting, inflation and rates to Economics.

Live at **[raiwet.ca/guides/markets](https://raiwet.ca/guides/markets/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/markets/index.html` | The page, and the Guide |
| `docs/markets/assets/css/style.css` | This guide's own colours |
| `docs/markets/assets/js/exchange.js` | The sums: orders, returns, tax cost, bonds, value, margin, shorting, options and risk |
| `docs/markets/assets/js/floor.js` | Order types, things to own, players, ratios, crashes, habits, scams and the words, with their dates |
| `docs/markets/assets/js/figures.js` | The order book and price bars |
| `docs/markets/assets/js/practice.js` | The kinds of practice problem |
| `docs/markets/assets/js/explorers.js` | What you play with in the lessons |
| `docs/markets/assets/js/lessons.js` | The lessons, in order |
| `docs/markets/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Big typed numbers are read by `docs/assets/js/amounts.js`, and money coming in and going out is drawn by `docs/assets/js/dollars.js`. Both are shared by the guides here.

## Before relying on it

- **It isn't advice, and nobody licensed wrote it.** It has no live prices, and the companies in its examples are made up.

## Where it comes from

All looked up in December 2026.

- **Hours:** the TSX trades 9:30 to 4:00 Eastern. CIX plans extended hours from January 11, 2027, and TMX has proposed 7 am to 8 pm on Alpha.
- **Settlement, lots and steps:** one business day since May 27, 2024. Board lots of 100, 500 and 1,000. Steps of a cent, or half a cent under 50 cents. New steps for shares also listed in the US were put off to November 1, 2027.
- **Circuit breakers:** CIRO: 10% in five minutes (20% from 9:30 to 9:50) for one stock. 7, 13 and 20% for the whole market.
- **Margin:** CIRO: 30% on its reduced list, 50% at $2 and up, 60, 80 and 100% below. Short: 130 and 150%. The new rule on short sales is from August 11, 2026.
- **Protection:** CIPF, up to $1 million for each group of accounts.
- **Tax:** CRA: half of a gain, the superficial loss rule (30 days either side, and the least of three amounts), and average cost. The plan to raise the taxed part was cancelled in March 2025.
- **Funds:** SPIVA Canada, mid-2026: Canadian equity funds behind the index: 93.3% over one year, 92.2% over three, 96.0% over five and 98.8% over ten. Morningstar, *Mind the Gap* 2026: 8.7% for the average dollar, 9.9% for the funds. A 2026 paper in the Financial Analysts Journal puts bad timing at only 0.10% a year.
- **The long run:** UBS Global Investment Returns Yearbook 2026: US shares 6.6% a year after inflation since 1900, and bonds 1.6%. Bessembinder: about 4% of US shares made all the net gain, and about 58% did worse than Treasury bills.
- **Day traders:** Chague, De-Losso and Giovannetti: 97% of those who lasted 300 days lost. Barber, Lee, Liu and Odean, for Taiwan.
- **The TSX's make-up:** late November 2025.
- **Fake sites:** the CSA, 2026.
- **The help line:** saskatchewan.ca.
- **Option prices:** Black and Scholes, checked against Hull's example (4.76 and 0.81).
- **Common knowledge, not looked up one by one:** the crash dates and drops, GameStop, Nortel, Bre-X, the first ETF, US withholding tax, the TFSA and day trading, Barber and Odean's 11.4 and 17.9%, and the usual habits of mind.

## Keeping it current

- **After January 11, 2027:** did CIX's longer hours start, and TMX's? Lesson `day`
- **November 1, 2027:** new price steps. `step` in exchange.js, and lesson `day`
- **Each spring and fall:** SPIVA Canada, Morningstar and UBS (`STUDY`, and lessons `history`, `beat` and `when`)
- **Each year:** the TSX's make-up (`SECTORS`), and any change to capital gains in the federal budget
- **Now and then:** CIRO's margin rates (`least`, and the margin and short tools)

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `markets-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It explains, and never says what to buy.** Its companies are made up; real ones come up only as history. It shows no live prices.
- **Where people disagree (picking shares, crypto, short selling), it gives both sides.**
- **Rules and studies carry a date.**
