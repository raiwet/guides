# Databases Guide

Databases, from nothing: for anyone with a spreadsheet that's getting out of hand, and for geologists with a drill hole database to build or check.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes. The ones on SQL make up a table and work out the answer
- **Tools:** run SQL on sample tables or your own, ready-made questions, check a table, check a drill database, match two lists, compare two versions, turn a table from wide to long and back, write CREATE TABLE, fix dates, check a backup plan, pick a kind of database, and the words

Live at **[raiwet.ca/guides/databases](https://raiwet.ca/guides/databases/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/databases/index.html` | The page, and the Guide |
| `docs/databases/assets/css/style.css` | This guide's own colours |
| `docs/databases/assets/js/samples.js` | The made-up tables: a drill program, and a consultant’s books |
| `docs/databases/assets/js/query.js` | The SQL engine: reads a question, and answers it from tables |
| `docs/databases/assets/js/tables.js` | Work on pasted tables: reading, checking, matching, comparing, turning, dates, and advice |
| `docs/databases/assets/js/words.js` | Ways to keep data, ready-made questions, the tables of a drill database, and the glossary |
| `docs/databases/assets/js/figures.js` | The drawings |
| `docs/databases/assets/js/practice.js` | The kinds of practice problem |
| `docs/databases/assets/js/explorers.js` | What you play with in the lessons |
| `docs/databases/assets/js/lessons.js` | The lessons, in order |
| `docs/databases/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock and beds are drawn by `docs/assets/js/rocks.js`, shared by the guides here.

## Where it comes from

- **Drill data:** CIM, *Mineral Exploration Best Practice Guidelines*, November 2018 (sections 2.1.1, 2.2, 2.6.6 and 2.7): spreadsheets for early work, a relational database for discovery and delineation, and the difference between validating and verifying. British Columbia Geological Survey, *GeoFile 2025-11*: 18 tables, about 6,000 holes, results kept long, with 12 code tables.
- **SQLite:** sqlite.org, "Appropriate Uses For SQLite" (one writer at a time, 281 TB, and why not over a network).
- **Formats that last:** Library of Congress, Recommended Formats Statement, datasets.
- **What spreadsheets change:** Microsoft Support, "Set automatic data conversions".
- **Backups:** the 3-2-1 rule, as CISA gives it.
- **Table design, SQL and daily habits** are common knowledge, and not from one source.

## The SQL engine

`query.js` is our own, about 250 lines, so the guide needs no library. It's checked against real SQLite: `tests/make-queries.py` asks SQLite 60 questions of the sample tables and saves the answers in `tests/files/queries.json`, and the tests ask `query.js` the same ones. **If you change `samples.js` or add a question, run it again** (how is at its top).

It differs from SQLite on purpose in two ways: 5 / 2 is 2.5, and a column that isn't grouped or summed is an error (SQLite picks a row). Its error messages are written for people who are learning. It has no CREATE, ALTER, RIGHT JOIN or window functions.

## Keeping it current

- The kinds of database and their programs are in `WAYS` in `words.js`. Drill hole systems get bought and renamed: check the names now and then
- Excel's settings for automatic conversion, in the lesson `csv`, have moved before

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `databases-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **The SQL engine is tested against SQLite.** `tests/make-queries.py` saves SQLite's answers to 60 questions: run it again after changing `samples.js`.
- **Two differences are on purpose:** 5 / 2 is 2.5, and a column that isn't grouped is an error.
