# Reporting Guide

For geologists who have to write things down for other people: investors, regulators, the province, and whoever has the job next. It's written for mineral exploration in Canada, and starts from nothing.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** check a news release, report an interval, find out if a technical report's needed, count days, a company's filing dates, who can sign, draft a certificate, quote a historical estimate, the 27 items of a technical report, add up assessment work, share it across claims, what goes in an assessment report, papers for the field, and the words

Live at **[raiwet.ca/guides/reporting](https://raiwet.ca/guides/reporting/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/reporting/index.html` | The page, and the Guide |
| `docs/reporting/assets/css/style.css` | This guide's own colours |
| `docs/reporting/assets/js/papers.js` | What each rule asks for: triggers, items, deadlines, checklists, the words the draft checker looks for, and the glossary |
| `docs/reporting/assets/js/filing.js` | The sums: dates, intervals, assessment work, and reading a draft |
| `docs/reporting/assets/js/figures.js` | The drawings |
| `docs/reporting/assets/js/practice.js` | The kinds of practice problem |
| `docs/reporting/assets/js/explorers.js` | What you play with in the lessons |
| `docs/reporting/assets/js/lessons.js` | The lessons, in order |
| `docs/reporting/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Big typed numbers are read by `docs/assets/js/amounts.js`, shared by the guides here.

## Before relying on it

- **It isn't legal advice.** For anything real, read the rule, and ask the company's lawyer.
- **The draft checker only looks for words.** A clean result doesn't mean a release follows the rules.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **What can be said, and technical reports:** NI 43-101 (unofficial consolidation to June 9, 2023), its companion policy, and Form 43-101F1 (June 30, 2011). Read on the Ontario Securities Commission's site.
- **What's proposed:** CSA Notice and Request for Comment, June 12, 2025, with its Annex A.
- **What goes wrong:** CSA Staff Notice 43-311 (June 2020; 86 reports, 10 refiled) and 43-309 (April 2015; 130 slide decks, 49 letters).
- **Material changes:** Lundin Mining Corp. v. Markowich, 2025 SCC 39.
- **News releases:** TSX Venture Exchange Policy 3.3 and Appendix 3F.
- **Company filings:** NI 51-102, from the OSC's page on continuous disclosure, and Coordinated Blanket Order 51-933 (March 19, 2026) for filing twice a year.
- **Assessment work:** The Mineral Tenure Registry Regulations (amended to Sask. Reg. 62/2024), sections 60 to 71 and tables 2 and 3; and Assessment Report Guidelines, fall 2018. They disagree on office costs: 15% in the regulations, and 10% in the guidelines.
- **Seals:** APEGS, *Authentication of Documents: Use of Professional Seals*, April 2023.
- **Permits and spills:** Mineral Exploration Guidelines for Saskatchewan, 2016.
- **Writing, maps, news in order, and daily habits** are common practice, and not from one source. The made-up drill hole is only for the lessons.

## Keeping it current

- **NI 43-101:** a replacement was proposed in June 2025, and wasn't in force in late 2026. When it is, go through `papers.js` (TRIGGERS, ITEMS, NEVER, HISTORY, SWORN, NEW), the second and third parts of `lessons.js`, and the `certificate` and `old` tools. Mining Finance, Resource Estimation and QA/QC cover it too
- **Claims:** rates and caps are in `CLAIM` in `papers.js`. Drill Planning has the rates too, in `plans.js`
- **Spills and permits:** `CLOCKS` and `FIELD` in `papers.js`, and the lesson `tell`. Look for guidelines newer than 2016
- **Filing twice a year:** a pilot. See if it's been made permanent, or ended

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `reporting-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It explains the rules, and isn't legal advice.** It follows the 2011 NI 43-101 until the new one's in force.
- **Its draft checker only looks for words** (`WORDS` and `WANTED` in `papers.js`). No lookbehind in them: older iPhones can't read it.
