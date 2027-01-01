# Mining Development Guide

For learning a mine's whole life, from choosing the ground to long after it closes, and what a geologist does at each stage.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** what stage a project's at, approvals in Saskatchewan, project timeline, odds, how good an estimate is, plan against reality, ramp or shaft, ramp-up, tailings storage, cover volume and cost, pit lake filling, long-term care fund, notable places and a glossary
- **Covers:** 64 lessons: before exploration, discovery to resource, studies, assessment and approvals, the decision to build, building, running, closing and looking after it

Michael asked for this (2026-12-28): mining development, "from very start of process (prior to exploration) to remediation and after".

Live at **[raiwet.ca/guides/mining-development](https://raiwet.ca/guides/mining-development/)**.

## Where it stops

- **Mining methods** get a short mention only. He wants a guide on those, and another on how ore becomes a product
- **Raising money** is the Mining Finance Guide's. **Estimating a resource** is Resource Estimation's. **NI 43-101, claims and exploration permits** are Reporting's. **Acid rock tests and sampling** are Environmental Science's. **Taylor's rule, discounting and processing** are Commodity's

## Files

| File | What it is |
| --- | --- |
| `docs/mining-development/index.html` | The page, and the Guide |
| `docs/mining-development/assets/css/style.css` | This guide's own colours |
| `docs/mining-development/assets/js/sums.js` | Odds, schedules, NPV and IRR, care funds, ramps, tailings, covers, pit lakes and ramp-up. `STUDIES` has the accuracy of each study |
| `docs/mining-development/assets/js/facts.js` | The stages (`STAGES`), sets of facts to flip through (`SETS`), histories in order (`TALES`), and the glossary |
| `docs/mining-development/assets/js/places.js` | Projects and mines in Saskatchewan, Canada and the world, for the shared `cases.js` |
| `docs/mining-development/assets/js/figures.js` | The drawings |
| `docs/mining-development/assets/js/practice.js` | The kinds of practice problem |
| `docs/mining-development/assets/js/explorers.js` | What you play with in the lessons |
| `docs/mining-development/assets/js/lessons.js` | The lessons, in order |
| `docs/mining-development/assets/js/app.js` | The tools. `REACHED` is what's next at each stage |

The lessons, practice and tabs are shared, on the main site: `learn.js`, `learn-parts.js` and their styles.

## Before relying on it

- **It isn't legal, financial or engineering advice.** The approvals tool lists the main ones only
- **Times, costs and odds at each stage** are typical ranges from common practice, and not from one source. The years left in "What stage is it at?" are the guide's own judgement
- **Accuracy and contingency for each kind of study** vary between textbooks and companies. These are common ones
- **The curve of what can still be changed** is a sketch, and says so
- **"Plan against reality" is a simple model:** the same earnings every year, and no tax unless it's typed in
- **The pit lake tool** uses steady yearly flows, and the full lake's evaporation
- **Costs in the tools' examples** are made up to be plausible. They aren't quotes
- **Nobody qualified has gone over it:** no mining engineer, regulator, or anyone from the First Nations, Métis or other communities it mentions. The tools haven't been tried on a real project

## Where it comes from

Looked up on 2027-01-01. Several pages were read through a summary or a search result, not in full:

- **Saskatchewan's closure rules:** the [Mineral Industry Environmental Protection Regulations, 1996](https://pubsaskdev.blob.core.windows.net/pubsask-prod/1757/E10-2r7.pdf), sections 10 to 22: security, five-year reviews, 180 days, 60 days' notice, and release
- **Advanced exploration:** the province's [guide to it](https://publications.saskatchewan.ca/api/v1/products/125942/formats/147403/download)
- **Institutional Control Program:** its [annual report](https://publications.saskatchewan.ca/api/v1/products/127320/formats/150120/download) (78 sites, March 31, 2026)
- **Consultation policy:** the Government of Saskatchewan (2023), and news stories on the FSIN's response
- **Federal limits:** the Physical Activities Regulations, current to September 2026
- **Time to production:** S&P Global Market Intelligence, 2024, 2025 and July 2026
- **Overruns:** McKinsey (80 projects) and Export Development Canada (78 projects)
- **Tailings standard:** ICMM's progress report, November 2025
- **Rook I:** the Canadian Nuclear Safety Commission, and NexGen. **McIlvenna Bay:** Foran, and Eldorado Gold's filings to October 2026. **Jansen:** BHP, January to October 2026. **Cluff Lake:** Orano and the Commission. **Gunnar:** the CBC, World Nuclear News and the Saskatchewan legislature

General knowledge, not one source, **so check before quoting:** most other places' stories and numbers (Voisey's Bay, Giant, Faro, Sullivan, Britannia, Panguna, Cobre Panamá, Pascua-Lama, Cigar Lake's floods, Uranium City), early dates at Cluff Lake and McIlvenna Bay, how tailings dams compare, kinds of contract, commissioning, sinking and ramp speeds, and how many abandoned mines Canada has.

### Look up now and then

- **Early 2027:** whether McIlvenna Bay has reached commercial production. Its last forecast was late 2026
- **Mid-2027:** whether Jansen has started, and its cost
- **Rook I's** building, and its licence to operate (about 2030)
- **Whether Canada and Saskatchewan** have signed their agreement on joint assessments (the lesson `federal`, and Environmental Science)
- **Each summer:** S&P Global's time to production, and the Institutional Control Program's count

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `mining-development-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Follow `about/indigenous-history.md`** for the lessons on consultation and agreements
- **Something to play with** has to be used in a lesson. A test checks
