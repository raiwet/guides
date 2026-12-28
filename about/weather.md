# Weather and Climate Guide

How weather works, from the ground up, and mostly from Saskatchewan: the air, clouds, wind, highs and lows, thunderstorms, blizzards, forecasts, climate, and using it all in a garden or a field camp.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** what it feels like, water in the air, how high the clouds are, what cloud that is, damp in the house, pressure and height, wind, wind from a map, over the mountains, will storms build, how far the lightning is, hail, tornado damage, snow, rain, frost tonight, heat for growing, what's usual here, the 100-year storm, is it worth getting ready, score a forecaster, read an airport's report, what to do, and the words

It links to other guides rather than repeating them: why it's warming to Environmental Science, the seasons to Astronomy, contours to Maps and GIS, and ice ages to Glacial.

Live at **[raiwet.ca/guides/weather](https://raiwet.ca/guides/weather/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/weather/index.html` | The page, and the Guide |
| `docs/weather/assets/css/style.css` | This guide's own colours |
| `docs/weather/assets/js/air.js` | The sums: how it feels, damp, rising air, pressure, wind, hail, snow, frost and chances, and reading a METAR |
| `docs/weather/assets/js/skies.js` | The clouds, six towns’ averages, air masses, storms, hazards, records and words |
| `docs/weather/assets/js/figures.js` | The drawings: clouds, fronts, lows, storms, mountains, the world’s belts and a town’s year |
| `docs/weather/assets/js/practice.js` | The kinds of practice problem |
| `docs/weather/assets/js/explorers.js` | What you play with in the lessons |
| `docs/weather/assets/js/lessons.js` | The lessons, in order |
| `docs/weather/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Big typed numbers are read by `docs/assets/js/amounts.js`.

## Before relying on it

- **It has no live forecast or alerts.** Use Environment Canada's. Your site's own safety plan comes before anything here.
- **The frost, window, storm and wind-load tools are rough.**
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

Looked up in December 2026:

- **Wind chill and frostbite times:** Environment Canada's index and table. An extreme cold warning in southern Saskatchewan has usually been at −40 (City of Regina, Environment Canada). Since November 2025, Impact Guides replace the old fixed limits.
- **Alert colours:** Environment Canada, from November 26, 2025. Alert Ready is for tornado warnings, and storms with gusts of 130 km/h or hail of 7 cm.
- **Tornadoes:** 40 in Saskatchewan in 2026, with 18 on July 10 and 11. North Portal to Oxbow, June 9: EF3, 245 km/h, 32 km (Northern Tornadoes Project). A usual year is given as 14 to 18.
- **June 9 and 10, 2026:** about $923 million insured (CTV, December 2026, from Environment Canada's top ten).
- **Records:** Lytton 49.6 °C, Midale and Yellow Grass 45.0, Prince Albert −56.7, Snag −63.0. Hail: Markerville 292.71 g (2022) and Cedoux 290 g (1973; its day is given as July 31 or August 27). Buffalo Gap, May 30, 1961: over 250 mm in under an hour. Regina, June 30, 1912: 28 killed.
- **Pincher Creek:** Wikipedia now gives −23.2 to 2.2 °C in an hour on January 6, 1966. Older sources say 41 °C in 1962, which is doubted.
- **El Niño:** NOAA, December 10, 2026: very strong, near its peak, fading by spring. In 2023–24, much of Saskatchewan was 2 to 6 °C warmer than normal (CBC).
- **AI forecasts:** Environment Canada's hybrid system has been in use since May 2026, with its six-day forecast as good as its old five-day.
- **Forecast skill:** about 90% at 5 days, 80% at 7, and 50% at 10 (NOAA).
- **Lightning:** two or three deaths and about 180 injuries a year in Canada (Environment Canada).
- **Stuck in a blizzard:** about 10 minutes of engine each half hour (Public Safety Canada).
- **Town averages:** Environment Canada's 1991 to 2020 normals, read from Wikipedia. Swift Current's there are 1981 to 2010, as is La Ronge's snow.
- **Indoor damp:** CMHC, under 40% near zero to 15% at −30 °C.

Rising air was checked against MetPy: 30 °C with a dew point of 20 °C, lifted from 940 to 500 hPa, gives −0.5 against its −0.6, and 20 with 5 gives −18.9 against −19.0. The frost tool is a rule of thumb. Sketches: warmth against height on a cold night, distance from the sea, and how forecasts fade.

To check again:

- **Each January:** last year's tornado count and records (`skies.js`, and the lessons `tornado` and `shift`)
- **Spring 2027:** how the El Niño winter turned out (`nino`)
- **Alerts** (`alerts`), if the colours or phone rules change
- **AI forecasting** (`models`), which is changing quickly
- **Swift Current's** newer averages, if they come out

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `weather-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It never shows a live forecast,** and sends people to Environment Canada for one. Its safety advice follows Environment Canada and Public Safety Canada: check theirs before changing it.
- **Its temperature boxes have a ± button** (`.flip` in its `style.css`). Copy that for any guide whose numbers go below zero.
- **Why it's warming stays in the Environmental Science Guide.**
