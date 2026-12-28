# QA/QC Guide

For anyone who takes samples, sends them to a lab, or signs for the results. It's written for mineral exploration, and starts from nothing.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** plan a program, chart a standard, check blanks, compare duplicates, compare two labs, find what to run again in a batch, what to do when a check fails, how big a sample to take, where the error comes from, screen fire assays, find mistakes in an assay table, draft the QA/QC paragraph for a news release, and the words

Live at **[raiwet.ca/guides/qaqc](https://raiwet.ca/guides/qaqc/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/qaqc/index.html` | The page, and the Guide |
| `docs/qaqc/assets/css/style.css` | This guide's own colours |
| `docs/qaqc/assets/js/checks.js` | The sums: control charts, blanks, duplicates, two labs, batches, sampling error, screen assays and assay tables |
| `docs/qaqc/assets/js/protocols.js` | Limits, checklists, what to do when a check fails, and the words |
| `docs/qaqc/assets/js/figures.js` | The drawings |
| `docs/qaqc/assets/js/practice.js` | The kinds of practice problem |
| `docs/qaqc/assets/js/explorers.js` | What you play with in the lessons |
| `docs/qaqc/assets/js/lessons.js` | The lessons, in order |
| `docs/qaqc/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. 

## Before relying on it

- **Your company's written rules come first,** and should be set before results come in.
- **The sample size tool is for comparing plans.** Gold's part of it is a rough guess.
- **The write-up is a draft.** A qualified person has to check it, and own it.

## Where it comes from

- **What a program should have:** CIM, *Mineral Exploration Best Practice Guidelines*, November 23, 2018.
- **Pairs, and CV:** Abzalov, M.Z., 2008, *Quality control of assay data*, Exploration and Mining Geology 17, 131–144. The table of best and acceptable values was read from its copy in Geoscience Canada 41 (2014), 75.
- **HARD targets, coarse gold, and rerunning a batch:** Dominy, S.C. and others, 2022, *Quality and sampling error quantification for gold mineral resource estimation*, Spectroscopy Europe.
- **How many checks:** Méndez, S., 2011, *A discussion on current quality-control practices in mineral exploration*: close to 20% of samples in all.
- **Rules for standards:** past 3 SD, or two in a row past 2, as in Geoscience Canada 41, 75. The rules come from Shewhart's control charts and Western Electric's.
- **Sampling error:** Gy's formula, with the liberation factor raised to 1.5, as François-Bongarçon suggested for gold.
- **Comparing labs:** reduced major axis regression, with the errors in Davis, *Statistics and Data Analysis in Geology*.
- **What has to be disclosed:** NI 43-101, sections 3.2 and 3.3, and Items 11 and 12 of Form 43-101F1 (the 2011 text, still in force in late 2026).
- **Bre-X:** The Northern Miner, March to May 1997.
- **Crushing and grinding targets, blank limits, lab visits and custody** are common practice, and not from one source.

## Keeping it current

- **NI 43-101:** a replacement was proposed in June 2025, and wasn't in force in late 2026. When it is, change the lesson `tell`, the `write` tool and the words. The Mining Finance and Resource Estimation Guides cover it too
- **JORC:** a new code was expected in 2026 or later. The lesson `tell` mentions it
- **CIM's guidelines:** see if there's a newer one than 2018

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `qaqc-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Many of its limits are common practice, not rules,** and it says so. Keep that.
