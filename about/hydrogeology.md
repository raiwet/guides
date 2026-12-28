# Hydrogeology Guide

For anyone who drinks from a well, drills one, or has to deal with water in the ground at work. It starts from nothing.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** flow and speed, which way water's going, drawdown, a pumping test, a slug test, what a well can give, its capture zone, reading a water test, water into a pit, changing units, a check of your own well, and the words

Live at **[raiwet.ca/guides/hydrogeology](https://raiwet.ca/guides/hydrogeology/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/hydrogeology/index.html` | The page, and the Guide |
| `docs/hydrogeology/assets/css/style.css` | This guide's own colours |
| `docs/hydrogeology/assets/js/water.js` | The sums: Darcy, three wells, Theis, pumping and slug tests, capture zones, pits and water chemistry |
| `docs/hydrogeology/assets/js/ground.js` | What each kind of ground does, Saskatchewan’s aquifers, limits, wells, contaminants, checks and words |
| `docs/hydrogeology/assets/js/figures.js` | The drawings |
| `docs/hydrogeology/assets/js/practice.js` | The kinds of practice problem |
| `docs/hydrogeology/assets/js/explorers.js` | What you play with in the lessons |
| `docs/hydrogeology/assets/js/lessons.js` | The lessons, in order |
| `docs/hydrogeology/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock symbols come from `docs/assets/js/rocks.js`, shared by the guides here.

## Before relying on it

- **It never says water is safe to drink.** That takes a lab, and HealthLine or a public health officer.
- **The tools assume ideal ground,** which no real aquifer is. They're for learning and rough checks.

## Where it comes from

- **Saskatchewan's wells, setback distances, tests and drinking water limits:** Water Security Agency, *Saskatchewan Guide to Private Well and Water Management*, June 2025.
- **Licences:** Water Security Agency, *Domestic Purpose Water Use* and *Groundwater Approval Process*: 5,000 m³ a year without a licence, a permit to investigate, a 24-hour test, two observation wells, and a report within 60 days.
- **Federal limits:** Health Canada's summary tables, December 2025.
- **K:** Domenico and Schwartz, 1990. **Porosity:** Freeze and Cherry, 1979. **Specific yield:** Johnson, 1967. Till's porosity and yield are typical numbers.
- **Well tests:** Theis, 1935; Cooper and Jacob, 1946; Hvorslev, 1951. The tests use the Oude Korendijk pumping test, published in Kruseman and de Ridder, and printed tables of W(u).
- **Twenty-year yield (Q20):** Farvolden's rule, used in Alberta and on the Prairies.
- **What the aquifers are like, plumes, clean-ups, mines and costs** are general knowledge, kept to what's widely agreed.

## Keeping it current

- **Drinking water limits:** `LIMITS` in `ground.js`. Health Canada was reviewing arsenic in 2025, and Saskatchewan's numbers for iron, lead, sodium and selenium differ from the federal ones
- **Rules:** `HOME` in `ground.js`, and the lesson `rules`

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `hydrogeology-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It never says water is safe to drink.** Its water test tool compares numbers with limits, and points people to a lab and HealthLine.
- **Its limits are Saskatchewan's,** with Health Canada's beside them where they differ.
