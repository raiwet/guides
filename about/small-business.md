# Small Business Guide

For anyone starting or running a small business in Saskatchewan, and most of all people who sell their own time: consultants, contractors and trades.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** 20 of them: runway, incorporation, contractor or employee, day rates, break-even, price changes, invoices, cash flow, the GST quick method, tax to set aside, late penalties, home and vehicle costs, capital cost allowance, salary and dividends, what staff cost, loans, what a business is worth, deadlines, notable cases and a glossary

Live at **[raiwet.ca/guides/small-business](https://raiwet.ca/guides/small-business/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/small-business/index.html` | The page, and the Guide |
| `docs/small-business/assets/css/style.css` | This guide's own colours |
| `docs/small-business/assets/js/rules.js` | Every rate, limit and date, with the year it’s for, and the glossary. To bring the guide up to date, start here |
| `docs/small-business/assets/js/sums.js` | The sums: tax, a corporation, day rates, GST, cash flow, writing things off, penalties, loans, staff and dates |
| `docs/small-business/assets/js/facts.js` | Short sets of facts to flip through in the lessons (`SETS`), and court cases and well-known businesses (`CASES`) |
| `docs/small-business/assets/js/figures.js` | The drawings |
| `docs/small-business/assets/js/practice.js` | The first 27 lessons’ kinds of practice problem |
| `docs/small-business/assets/js/questions.js` | The kinds for the 51 lessons added on 2026-12-31, each with its lesson’s ID |
| `docs/small-business/assets/js/explorers.js` | What you play with in the lessons |
| `docs/small-business/assets/js/lessons.js` | The lessons, in order. Their numbers come from `rules.js` |
| `docs/small-business/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. What the money guides draw with is in `docs/assets/js/dollars.js`, shared with Mining Finance.

## Before relying on it

- **It isn't tax, legal or investment advice.** An hour with an accountant before incorporating, and with a lawyer before signing something big, is money well spent.
- **Corporate tax rates are 2026's.** The November 2026 federal budget didn't change them, and Saskatchewan's spring budget could.
- **Laws were mostly read as summaries,** from law firms, accountants and government pages, and not in full.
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

Added on 2026-12-31, and looked up then:

- **First-year write-offs:** the Productivity Mega Deduction, proposed September 15, 2026 and in Bill C-43 since November 26. Finance Canada's release, CPA Canada, and accountants' summaries for which vehicles are left out. The one-and-a-half-times rule for 2027 is from PwC's and Thomson Reuters' summaries
- **Tax-free gain on shares:** $1,308,150 for 2027 (accountants quoting the CRA's chart). The guide used to say $1.25 million
- **Late interest:** 7%, and 3% on shareholder loans, January to March 2027
- **Staff:** minimum wage $15.70 (the province, June 29, 2026), notice periods, vacation and last pay (the province's pages)
- **WCB:** a $1.22 average for 2027 (news reports). The $112,477 maximum is from a payroll site that cites WCB's policy, so check it on WCB's own page
- **Prompt payment:** Osler, Miller Thomson and MLT Aikins on the 2022 rules, and who's left out
- **Significant control register:** in force March 12, 2023
- **HST rates:** the CRA. **SECOR:** Energy Safety Canada
- **The thumbs-up case, Bhasin and Tercon:** the Supreme Court's docket, news and law firms

**General knowledge, and not checked one by one:** the other court cases and the well-known businesses, section 85 and its forms, income splitting, holding companies, the tax on a company's investments (50.67%, with 30.67% refundable), shareholder loan timing, objections and reviews, GST receipt limits, payroll penalties, builders' liens and small claims steps, copyright, consumer proposals, lending programs, other provinces' registration and licences, what buyers pay for a small business, and most of the practical advice.

## Keeping it current

Nearly all of it changes on January 1. Personal tax and CPP are in the shared `docs/assets/js/taxes.js`, which the Personal Finance Guide uses too, and the rest is in `rules.js`; the tests hold the 2027 rates, so they need changing too. Look each one up, and don't go from memory.

- Each December: tax brackets, basic amounts, CPP rates and ceilings, and kilometre rates
- Each spring, after the budgets: corporate tax rates, PST, and what new equipment can be written off in its first year
- Registry fees in Saskatchewan (a new table came out in April 2026), so the guide gives only rough amounts
- APEGS: whether Permission to Consult is fully gone, and the certificate for sole proprietors
- **Proposed, and not law as of December 2026:** one May 15 date to file and pay, first for 2027 taxes, and a $7,500 limit for instalments from 2028. If it passes, change `dates` in `sums.js`, `INSTALMENT` in `rules.js`, and the lessons `tax` and `year`
- WCB rates and its highest insurable earnings (`WCB` in `rules.js`), each December
- **Bill C-43:** if it's passed, change the lesson `cca`, its explorer and tool, `WRITE` in `rules.js`, and the question about it. Its other parts too: the budget also proposed a $15 million exemption for new shares (the lesson `sell`)
- The minimum wage each October 1 (`WAGE`, `labour` in `facts.js`, and a question), and the CRA's interest rates each quarter (`OVERDUE`; 7% and 3% are also written in the lessons `overdue` and `loan`)
- The tax-free gain on shares each January (`EXEMPT`)

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `small-business-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its rates are for 2027.** Update them each December or January, with `YEAR` and `CHECKED`. Personal tax and CPP are in the shared `taxes.js`, which Personal Finance uses too. The tests compare the tax with a published table, so they need the new one.
- **It explains, and isn't tax or legal advice.** Its tax tools say so.
- **A comma in a number is for thousands,** and a dollar sign is fine.
