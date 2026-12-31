# Drilling and Core Logging Guide

For anyone who has to log core, or wants to know what the drill's doing. It starts from nothing.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes. One kind trains your eye to judge how much sulphide there is
- **Tools:** 20 of them: recovery and RQD, checking depths, fracture frequency, RMR and Q′, point load strength, writing a description, eye to assay, vein density, marking samples, sample weight, RC sample recovery, density, hole path from surveys, metres a shift, radiation dose, logger agreement, logging pace, is the log done, notable holes, and the glossary

Live at **[raiwet.ca/guides/core-logging](https://raiwet.ca/guides/core-logging/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/core-logging/index.html` | The page, and the Guide |
| `docs/core-logging/assets/css/style.css` | This guide's own colours |
| `docs/core-logging/assets/js/bench.js` | The sums: recovery, RQD, rock mass, samples, weights, metal, metres a shift, dose, point load, veins, hole paths, kappa and pace |
| `docs/core-logging/assets/js/shack.js` | The drill, breaks, strength, alteration, minerals, checks, hazards, limits and words |
| `docs/core-logging/assets/js/facts.js` | Short sets of facts to flip through in the lessons (`SETS`) |
| `docs/core-logging/assets/js/places.js` | The 18 real holes: Saskatchewan, Canada, then the world |
| `docs/core-logging/assets/js/figures.js` | The drawings |
| `docs/core-logging/assets/js/practice.js` | The first 24 lessons’ kinds of practice problem |
| `docs/core-logging/assets/js/questions.js` | The kinds for the 47 lessons added on 2026-12-31 |
| `docs/core-logging/assets/js/explorers.js` | What you play with in the lessons |
| `docs/core-logging/assets/js/lessons.js` | The lessons, in order |
| `docs/core-logging/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock symbols come from `docs/assets/js/rocks.js`, and the real places work through `docs/assets/js/cases.js`, both shared by the guides here.

## Before relying on it

- **It doesn't say what's safe.** An engineer decides what's safe to stand under, and a radiation plan needs more than the dose tool, which counts gamma from outside only.
- **Grade by eye reads high.** An assay is the answer.
- **The drilling time tool is a rough guess.**
- **Point load strength** is only as good as its multiplier. 24 is an average, and rocks run from about 15 to 30.
- **Most of the logging advice is general knowledge.** It hasn't been checked one line at a time.

## Where it comes from

- **Good practice for logging, sampling and checking the lab:** CIM Mineral Exploration Best Practice Guidelines, November 2018. It gives no numbers, so how many checks and what lengths are common practice.
- **RQD:** Deere and Deere, 1989, and ASTM D6032: sound pieces of at least 100 mm, along the middle, natural breaks only.
- **RMR:** Bieniawski's 1989 table, without the change for direction. **Q:** Barton, Lien and Lunde, 1974, without water and stress.
- **Strength by hammer:** the ISRM's field grades, R1 to R6.
- **Silica:** 0.05 mg/m³ over 8 hours in Saskatchewan (WorkSafe Saskatchewan, December 2024). Alberta and BC are 0.025.
- **Radiation:** 1 mSv a year for the public, and naming radiation workers (The Radiation Health and Safety Regulations, 2024). 1 μSv an hour above stored core, and 1 Bq/g for shipping (Mineral Exploration Guidelines for Saskatchewan, 2012).
- **Metal in minerals and their densities:** from their formulas, and standard mineral references. Sphalerite is given some iron.
- **How far eyes read high, metres a shift, and typical lengths** are common practice and experience, not standards. The time a shift takes is this guide's own simple sum.

Added on 2026-12-31, and looked up then:

- **Sealing holes, storing core, spills and radioactive core:** the Mineral Exploration Guidelines for Saskatchewan, 2016
- **Keeping core, and using up to half for tests:** the Mineral Tenure Registry Regulations, section 92
- **Silica:** Saskatchewan's still at 0.05 mg/m³ in 2026 (CAREX and others)
- **Where old core can be seen:** the province's core labs in Regina and La Ronge, and the Canadian Digital Core Library (November 2026)
- **Core scanners:** GeologicAI's and Corescan's own pages
- **Point load:** summaries of ASTM D5731, and not the standard itself
- **Arrow, Kidd Creek, Eskay Creek and Bre-X:** The Northern Miner and other news

From general knowledge, and not looked up: the other 14 holes, core sizes, 80 to 100 turns a centimetre, Priest and Hudson's 1976 formula, how far orientation lines may jump, the words for kappa, how rocks and minerals look in core, and field hazards.

## Keeping it current

- **Silica:** Saskatchewan's limit is twice its neighbours', and its safety regulations were under review in 2025. Look it up each year: `SILICA` in `shack.js`, and the lesson `safe`
- **Radiation:** `PUBLIC` and `NEAR` in `shack.js`, and the lesson `hot`

- **Sealing and storage:** the sets `closing` and `store` in `facts.js`, if Saskatchewan's guidelines get a new edition
- **Scanners:** the set `scanners` in `facts.js`. They change fast

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `core-logging-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Strike and dip from core stay in the Structure Guide,** and reading a lab's checks stays in the Geochemistry and QA/QC Guides.
- **Its silica and radiation limits are Saskatchewan's,** in `shack.js` and the lessons `safe` and `hot`.
