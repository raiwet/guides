# Environmental Science Guide

Environmental science, from nothing, for geologists and anyone curious: how air, water, land and living things work together, what goes wrong, how it's measured, and what's done about it. It leans toward Saskatchewan and toward the work geologists do.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** the air quality number, a radon test, a carbon footprint, how green a lake is, oxygen in a river, soil lost from a slope, soil results against Canada's guidelines, dose from soil, how long something takes to fade, acid-base accounting, how varied a place is, what bottle to use, units, and the words

It links to other guides rather than repeating them: groundwater to Hydrogeology, permits and spills to Reporting, caribou to Drill Planning, blanks and duplicates to QA/QC.

Live at **[raiwet.ca/guides/environmental-science](https://raiwet.ca/guides/environmental-science/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/environmental-science/index.html` | The page, and the Guide |
| `docs/environmental-science/assets/css/style.css` | This guide's own colours |
| `docs/environmental-science/assets/js/balance.js` | The sums: air, warming, rivers, lakes, erosion, dose, fading, acid rock and variety |
| `docs/environmental-science/assets/js/planet.js` | Gases, power, limits, bottles, steps, history and the words, with their dates |
| `docs/environmental-science/assets/js/figures.js` | The drawings |
| `docs/environmental-science/assets/js/practice.js` | The kinds of practice problem |
| `docs/environmental-science/assets/js/explorers.js` | What you play with in the lessons |
| `docs/environmental-science/assets/js/lessons.js` | The lessons, in order |
| `docs/environmental-science/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Big typed numbers are read by `docs/assets/js/amounts.js`, shared by the guides here.

## Before relying on it

- **It isn't health, legal or engineering advice.** It's for learning and first checks.
- **The acid rock tool is a first sort,** and a real risk assessment or contaminated site report needs someone qualified.

## Where it comes from

All looked up in December 2026.

- **Climate:** WMO, *State of the Global Climate 2025* (March 2026): 1.43 °C in 2025, 1.55 °C in 2024, 423.9 ppm of CO₂ in 2024. *Canada's Changing Climate Report 2026*: 2.0 °C since 1948, about 1 °C more from 2021 to 2040, about 5 °C (3.8 to 6.6) above 1850–1900 by 2081–2100 on current policies. *Global Carbon Budget 2025*: 42.2 Gt of CO₂ in 2025. The warming sum is 3 °C a doubling (IPCC: likely 2.5 to 4), and 5.35 ln(C/C₀).
- **Emissions:** National Inventory Report 2026: 685 Mt in 2024, by sector, and Saskatchewan's 72 Mt. *Emission Factors and Reference Values*, version 4.0 (September 2026): fuels, and each province's grid (Saskatchewan 581 g/kWh).
- **Kinds of power:** UNECE (2022) for carbon, rounded. Deaths are from Our World in Data (Markandya and Wilkinson 2007; Sovacool 2016; UNSCEAR).
- **Air:** AQHI from Stieb and others (2008). The smoke rule (the last hour's PM2.5 over 10, rounded up) is the "1-h PM2.5 only" method in Yao and others (2019), which western Canada uses. CAAQS from the CCME, with PM2.5's 2030 numbers.
- **Radon:** Health Canada's 200 Bq/m³, and how soon to fix it. 1 in 5 homes (17.8%) in Canada and about 1 in 3 in Saskatchewan: 2024 Cross-Canada Survey.
- **Soil:** CCME's online table. Lead is the 2025 revision, which has two provisional sets: 61/61/82/600 and 70/113/154/600 mg/kg (0.5 and 1 IQ point).
- **Dose:** Health Canada's usual weights and soil swallowed: toddler 16.5 kg and 80 mg a day, adult 70.7 kg and 20 mg a day. The target of 0.2 is Health Canada's.
- **Acid rock:** Price, *Prediction Manual for Drainage Chemistry from Sulphidic Geologic Materials*, MEND 1.20.1 (2009): ratio under 1, 1 to 2, over 2.
- **Water:** Carlson (1977). Oxygen in water: Benson and Krause, as in Standard Methods. Streeter and Phelps (1925), with the usual temperature factors, 1.047 and 1.024.
- **Soil loss:** the Universal Soil Loss Equation, in metric (Wischmeier and Smith 1978). Its cover and practice factors are typical ones, and 300 for R is a placeholder, not Saskatchewan's.
- **Fires:** about 2.9 million hectares in 2025 (the province's review), and over 300,000 in 2026 (SPSA, October 2026).
- **Assessment:** The Environmental Assessment Act (Saskatchewan), section 2(d).
- **Common knowledge, not looked up one by one:** sample bottles and times, half-lives in soil, how much mercury grows up a food chain, succession, and environmental history.

## Keeping it current

- **Each spring:** the WMO report, the National Inventory Report (`SECTORS`, `PERSON` and the lesson `who`), and last year's fires (explorer `future`)
- **Each fall:** the federal emission factors (`GRIDS`, `FUELS`)
- **Now and then:** CCME's soil table (`SOIL`, `LEAD`). Lead's are still provisional
- **In 2027:** whether Canada and Saskatchewan have signed the co-operation agreement on assessments (draft, October 2026), in the lesson `assess`
- **2030:** new PM2.5 standards, 23 over a day and 8 over a year

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `environmental-science-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **On climate, it gives what's measured and agreed plainly,** says where it's less certain, and doesn't take sides on what to do about it.
- **Limits carry a year.** Lead's soil guideline changed in 2025, so check the date on any table before using it.
