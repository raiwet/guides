# Geologic Time Guide

For learning the geologic time scale, practising it, and looking up what was going on when.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** an age to its name, two ages compared, the chart, all of time shrunk down, golden spikes, which clock to use, and Saskatchewan's rocks by age

Live at **[raiwet.ca/guides/geologic-time](https://raiwet.ca/guides/geologic-time/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/geologic-time/index.html` | The page, and the Guide |
| `docs/geologic-time/assets/css/style.css` | This guide's own colours |
| `docs/geologic-time/assets/js/ages.js` | Each period’s story and name, the golden spikes, magnetic flips and Saskatchewan’s rocks. To add or change one, start here |
| `docs/geologic-time/assets/js/figures.js` | The drawings |
| `docs/geologic-time/assets/js/practice.js` | The kinds of practice problem |
| `docs/geologic-time/assets/js/explorers.js` | What you play with in the lessons |
| `docs/geologic-time/assets/js/lessons.js` | The lessons, in order |
| `docs/geologic-time/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. The time chart, its ages and its colours are `docs/assets/js/time.js` and `docs/assets/css/time.css`, shared by the guides here.

## Before relying on it

- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Ages:** the International Commission on Stratigraphy's chart, 2026/06. From 2024/12, it changed the bases of the Olenekian, Anisian and Wuchiapingian. To update it, change `time.js`: every guide that uses it follows.
- **Golden spikes:** the commission's list. The base of the Cretaceous has none yet.
- **Colours:** the Commission for the Geological Map of the World, in `time.css`. Stages take their period's name in words, not a colour.
- **Magnetic flips:** The Geologic Time Scale 2012, for the last 6 million years.
- **Anthropocene:** turned down as an epoch in March 2024 (International Union of Geological Sciences).
- **Saskatchewan:** rounded ages, from the province's stratigraphic correlation chart and published dates. Few of these rocks can be dated directly.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `geologic-time-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It teaches the subject. The Geologic Timescale (in the `geology` repo) is for looking things up.** When a new chart comes out, update the guides' shared `time.js` and that tool's `units.js`.
