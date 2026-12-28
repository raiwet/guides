# Personal Finance Guide

For anyone in Canada who wants a better handle on their own money. The rules are Saskatchewan's where provinces differ. It explains, and never says what to buy.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** take-home pay, a budget, growing savings, a credit card or loan, several debts in order, a mortgage, buying a home, TFSA or RRSP, TFSA room, fund fees, when to start CPP, how long savings last, and the words

Live at **[raiwet.ca/guides/personal-finance](https://raiwet.ca/guides/personal-finance/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/personal-finance/index.html` | The page, and the Guide |
| `docs/personal-finance/assets/css/style.css` | This guide's own colours |
| `docs/personal-finance/assets/js/rules.js` | Every limit, rate and date, with the year it’s for, and the words. To bring the guide up to date, start here |
| `docs/personal-finance/assets/js/sums.js` | The sums: loans, saving, mortgages, buying a home, TFSA and RRSP, pensions, and estates with no will |
| `docs/personal-finance/assets/js/figures.js` | The drawings |
| `docs/personal-finance/assets/js/practice.js` | The kinds of practice problem |
| `docs/personal-finance/assets/js/explorers.js` | What you play with in the lessons |
| `docs/personal-finance/assets/js/lessons.js` | The lessons, in order. Their numbers come from `rules.js` |
| `docs/personal-finance/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. What the money guides draw with is in `docs/assets/js/dollars.js`, and income tax is in `docs/assets/js/taxes.js`.

## Before relying on it

- **It isn't financial, tax or legal advice.** It doesn't know your situation, and it never says what to buy. For big or lasting decisions, talk to someone qualified.

## Where it comes from

- **Income tax:** federal and Saskatchewan brackets and basic amounts for 2027, from the CRA, in the shared `docs/assets/js/taxes.js`.
- **TFSA $7,500, RRSP $35,390, FHSA $8,000 for 2027:** the CRA (TFSA limit posted in late November 2026).
- **EI for 2027:** $1.64 per $100, up to $70,800 of pay, and $749 a week at most: the Canada Employment Insurance Commission. **No waiting week, and severance doesn't delay it:** Pilot Project 25, for claims that start October 11, 2026 to October 9, 2027.
- **CPP and OAS:** the 2026 maximums. CPP already being paid goes up 2.7% in January 2027, and OAS 0.4%. OAS starts to be taken back at $97,801 of income in 2027.
- **Mortgage insurance:** CMHC's premium table, and minimum down payments. **Title transfer:** ISC's fees, 0.4% of the value.
- **Interest rates:** the Bank of Canada's 2.75% on December 9, 2026, and the big banks' 4.95% prime.
- **Deposits:** CDIC ($100,000 a category) and Saskatchewan's Credit Union Deposit Guarantee Corporation (no limit). Budget 2026 proposes $250,000 for CDIC.
- **Payday loans:** $14 for each $100, and a 35% limit on other loans, since January 1, 2025. **NSF fees:** $10 at most at banks, since March 12, 2026.
- **Long-run returns:** FP Canada and the Institute of Financial Planning, *2026 Projection Assumption Guidelines*. **Fund fees:** PWL Capital, year-end 2025.
- **No will:** the Government of Saskatchewan's pages on wills and on beneficiaries. **Probate:** $7 for each $1,000.
- **Fraud:** the Canadian Anti-Fraud Centre's 2025 numbers.
- **Budgeting, insurance, credit scores, renting or buying, and the order to do things in** are general knowledge, kept to what's widely agreed.

## Keeping it current

Nearly all of it changes on January 1. Look each one up, and don't go from memory. The tests hold some of the numbers, so they need changing too.

- **Each December:** `taxes.js` (tax, CPP, EI), then `ROOM`, `HOME`, `WORK`, `PENSION` and `RATES` in `rules.js`
- **Each quarter, if you like:** OAS amounts, and the Bank of Canada's rate
- **Each July:** the Canada Child Benefit, and the Groceries and Essentials Benefit
- **Each April:** FP Canada's projection guidelines
- **Proposed, and not law as of December 2026:** one May 15 date to file and pay, first for 2027 taxes (spring 2028); an “RRSP for life” with no change to a RRIF at 71; and $250,000 of CDIC cover. Check whether they've passed
- **EI's extras** end for claims starting after October 9, 2027

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `personal-finance-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It explains, and never says what to buy.** Picking shares and how markets work are in the Stocks, Trading and Markets Guide.
- **Its numbers are for 2027.** Tax is in the shared `taxes.js`, which Small Business uses too.
- **A proposed law is called proposed until it passes.**
