# Well-Site Guide

For anyone learning the well-site geologist's job, practising it, and doing it.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** write up a sample, read shorthand, lag, when you'll get there, tops, surveys, landing, steering, gas ratios, mud pressure, and the words

Live at **[raiwet.ca/guides/well-site](https://raiwet.ca/guides/well-site/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/well-site/index.html` | The page, and the Guide |
| `docs/well-site/assets/css/style.css` | This guide's own colours |
| `docs/well-site/assets/js/wellsite.js` | The crew, the words, rocks as chips, shorthand, shows, markers and rules. To change a rule, start here |
| `docs/well-site/assets/js/drilling.js` | The sums: lag, depths, surveys, landing, steering, gas and pressure, and the made-up well that the drawings use |
| `docs/well-site/assets/js/figures.js` | The drawings |
| `docs/well-site/assets/js/practice.js` | The kinds of practice problem |
| `docs/well-site/assets/js/explorers.js` | What you play with in the lessons |
| `docs/well-site/assets/js/lessons.js` | The lessons, in order |
| `docs/well-site/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock symbols are in `docs/assets/js/rocks.js`, shared with other guides.

## Before relying on it

- **The pressure tool is for understanding only.** Never use it to run a well: that's the driller's and the engineer's job.
- **It doesn't replace safety courses,** the company's program, or the directive itself.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Describing samples:** the usual order and shorthand, from R.G. Swanson's *Sample Examination Manual* (AAPG, 1981). Companies differ in small ways.
- **Colour of fluorescence by oil gravity:** the usual table from the same manual.
- **Gas ratios:** Pixler (1969), and Haworth, Sellens and Whittaker (1985), with their published limits.
- **Saskatchewan's rules:** Directive PNG013, Well Data Submission Requirements, revision 2.1, June 2026: sample spacing, which wells send cuttings, two sets of vials, 30 days, core, tour and geological reports. The Petroleum Geology Guide has the same rules in `plays.js`: change both.
- **H₂S:** Saskatchewan's workplace limits, 10 ppm over 8 hours and 15 ppm over 15 minutes. 100 ppm is immediately dangerous (NIOSH).
- **Surveys:** the minimum curvature method, tested against a curve worked out by hand.
- **Layers under Saskatchewan:** the same ones as the Geology Guide.

The well in the drawings is made up.

## Keeping it current

- **Cuttings in Saskatchewan.** Changes to PNG013 and PNG010 were proposed on December 1, 2026, with comments until January 21, 2027, and new versions expected in February or March 2027. They would need cuttings from fewer wells, and logs from more. When they're out, update `RULES` in `wellsite.js`, and the lessons "Catching a sample" and "The paperwork".
- H₂S limits, and how long an H2S Alive ticket lasts (3 years)

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `well-site-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **A comma in a number is for thousands** (`1,450`) in its tools, because depths run that high.
- **Its rules are also in Petroleum Geology's `plays.js`:** change both.
- **Its shorthand is one list,** used by the tool that writes descriptions and the one that reads them.
- **Its drawings use the made-up well in `drilling.js`.**
- **Its pressure tool is for understanding only,** and says so. Safety lessons point to the real courses.
