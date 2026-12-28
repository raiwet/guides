# Small Business Guide

For anyone starting or running a small business in Saskatchewan, and most of all people who sell their own time: consultants, contractors and trades.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** sole proprietor or corporation, what to set aside for tax, whether the CRA would call you an employee, a day rate, an invoice, the GST quick method, cash flow, breaking even, home and vehicle costs, what's due when, and the words

Live at **[raiwet.ca/guides/small-business](https://raiwet.ca/guides/small-business/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/small-business/index.html` | The page, and the Guide |
| `docs/small-business/assets/css/style.css` | This guide's own colours |
| `docs/small-business/assets/js/rules.js` | Every rate, limit and date, with the year it’s for, and the words. To bring the guide up to date, start here |
| `docs/small-business/assets/js/sums.js` | The sums: tax, a corporation, day rates, GST, cash flow, breaking even and dates |
| `docs/small-business/assets/js/figures.js` | The drawings |
| `docs/small-business/assets/js/practice.js` | The kinds of practice problem |
| `docs/small-business/assets/js/explorers.js` | What you play with in the lessons |
| `docs/small-business/assets/js/lessons.js` | The lessons, in order. Their numbers come from `rules.js` |
| `docs/small-business/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. What the money guides draw with is in `docs/assets/js/dollars.js`, shared with Mining Finance.

## Before relying on it

- **It isn't tax, legal or investment advice.** An hour with an accountant before incorporating, and with a lawyer before signing something big, is money well spent.
- **Corporate tax rates are 2026's,** with no change announced for 2027.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Income tax:** federal and Saskatchewan brackets and basic amounts for 2027, from the CRA's indexation tables. The tests check the combined rates against TaxTips.ca's 2027 table.
- **CPP:** 2027 rates and ceilings, from the CRA. The base rate went down on January 1, 2027.
- **Corporate tax:** 9% federal and 1% Saskatchewan on the first $500,000. Saskatchewan's 1% is permanent, and runs to $600,000. A personal services business pays 33% and 12%.
- **GST:** 5%, the $30,000 small supplier limit, and the quick method's rates for Saskatchewan.
- **PST:** 6%. Bulletins PST-5 (registering), PST-46 (services) and PST-65 (engineers, geoscientists and architects), and the regulations.
- **Kilometre rates and the vehicle limit for 2027:** Department of Finance, December 22, 2026.
- **WCB Saskatchewan:** optional personal coverage, and its 2025 change for directors on the payroll.
- **APEGS:** certificates of authorization, and the end of Permission to Consult, passed by members on May 2, 2026.
- **Small claims:** $50,000 since April 1, 2024.

## Keeping it current

Nearly all of it changes on January 1. Personal tax and CPP are in the shared `docs/assets/js/taxes.js`, which the Personal Finance Guide uses too, and the rest is in `rules.js`; the tests hold the 2027 rates, so they need changing too. Look each one up, and don't go from memory.

- Each December: tax brackets, basic amounts, CPP rates and ceilings, and kilometre rates
- Each spring, after the budgets: corporate tax rates, PST, and what new equipment can be written off in its first year
- Registry fees in Saskatchewan (a new table came out in April 2026), so the guide gives only rough amounts
- APEGS: whether Permission to Consult is fully gone, and the certificate for sole proprietors
- **Proposed, and not law as of December 2026:** one May 15 date to file and pay, first for 2027 taxes, and a $7,500 limit for instalments from 2028. If it passes, change `dates` in `sums.js`, `INSTALMENT` in `rules.js`, and the lessons `tax` and `year`
- WCB rates and its highest insurable earnings

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `small-business-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its rates are for 2027.** Update them each December or January, with `YEAR` and `CHECKED`. Personal tax and CPP are in the shared `taxes.js`, which Personal Finance uses too. The tests compare the tax with a published table, so they need the new one.
- **It explains, and isn't tax or legal advice.** Its tax tools say so.
- **A comma in a number is for thousands,** and a dollar sign is fine.
