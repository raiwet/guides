# Astronomy Guide

The night sky and everything in it, from nothing: what's up from Saskatchewan, how we worked it out, the planets, rocks from space, stars, other worlds and the universe. It leans toward craters, meteorites and the geology of other worlds, as a geologist would want.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** what's up tonight, a map of the sky, the Moon, what's coming up, eclipses from Regina, day and night, look up a world, you on other worlds, orbits, light travel, brightness, a star's life, read starlight, a planet from a dip, black holes, stretched light, what if one hit, is it a meteorite, telescopes, star photos, rockets, and the words

It links to other guides rather than repeating them: forces and light to Physics, climate cycles to Environmental Science, chondrites to Geochemistry, black smokers to the Deposit Guide, and Kelvin's Earth to Geologic Time.

Live at **[raiwet.ca/guides/astronomy](https://raiwet.ca/guides/astronomy/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/astronomy/index.html` | The page, and the Guide |
| `docs/astronomy/assets/css/style.css` | This guide's own colours |
| `docs/astronomy/assets/js/sky.js` | Where the Sun, Moon and planets are, and when they rise and set |
| `docs/astronomy/assets/js/stars.js` | The stars and constellation lines on the map, with their licence |
| `docs/astronomy/assets/js/cosmos.js` | The sums: weight, orbits, light, stars, black holes, craters, telescopes, rockets and the growing universe |
| `docs/astronomy/assets/js/worlds.js` | The planets, moons, craters, showers, eclipses, meteorites and words |
| `docs/astronomy/assets/js/figures.js` | The drawings: the sky, the Moon, orbits, eclipses, spectra and craters |
| `docs/astronomy/assets/js/practice.js` | The kinds of practice problem |
| `docs/astronomy/assets/js/explorers.js` | What you play with in the lessons |
| `docs/astronomy/assets/js/lessons.js` | The lessons, in order |
| `docs/astronomy/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Big typed numbers are read by `docs/assets/js/amounts.js`.

## Before relying on it

- **Never look at the Sun** without glasses marked ISO 12312-2, or through anything without a filter made for the front of it.
- **The edge of a total eclipse could be off by some kilometres.** Use official maps to pick where to stand.

## Where it comes from

Looked up in December 2026:

- **Artemis:** II flew April 1 to 10, 2026 (NASA). III is an Earth-orbit docking test in summer 2027, and IV is to land in 2028 (NASA, October 2026).
- **Exoplanets:** 6,445 confirmed (NASA Exoplanet Archive news, 2026).
- **Moons:** Jupiter 101 and Saturn 285 in March 2026 (Minor Planet Center). JPL's later list has 115, 293 and Uranus at 29, so the guide rounds them.
- **K2-18b:** the April 2025 claim (Madhusudhan and others), and the reanalyses that didn't find it (Luque and others, *A&A*, August 2025; a NASA-led one, July 2025).
- **Cheyava Falls:** *Nature*, September 2025. Congress didn't fund Mars Sample Return in January 2026.
- **Bennu's salts:** NASA, January 2025: 11 of them, from calcite to halite and sylvite. Sugars were reported in December 2025.
- **3I/ATLAS:** Cordiner and others, *Nature*, June 2026: very rich in heavy water, perhaps 10 to 12 billion years old. Ages from its path run from 3 to 11 billion.
- **2024 YR4:** ruled out for the Moon by the Webb telescope in February 2026. **Apophis:** ESA.
- **Betelgeuse's partner, Siwarha:** confirmed in January 2026 (CfA), and pictured by Montargès and others, 2026.
- **Gravitational waves:** GWTC-5.0, May 26, 2026: 390.
- **Hubble tension:** 73.50 ± 0.81 (H0DN, 2026) and Planck's 67.4 ± 0.5. **DESI:** 2024 and 2025 releases.
- **MoM-z14:** redshift 14.44 (*Open Journal of Astrophysics*, January 2026).
- **Vera Rubin Observatory:** its survey began June 30, 2026.
- **Carswell:** 481.5 ± 0.8 million years (Alwmark and others, *GSA Bulletin*, 2017). The Earth Impact Database still says 115.
- **Cree star stories:** Wilfred Buck, in *The Walrus*, Canadian Geographic, Science Friday and the CBC.
- **Meteorites:** they belong to the landowner, and need an export permit (Chris Herd, University of Alberta, in CBC and CTV, 2023).

Worked out here, and checked:

- **Sun, Moon and planets:** against PyEphem, on 400 dates from 1950 to 2049: within 0.2° for every planet, 0.08° for the Moon, about 6 seconds for sunrise and 40 seconds for moonrise.
- **Eclipses:** from PyEphem, for Regina and Saskatoon. August 22, 2044 comes out as 0.997 in Regina, 1.004 at Swift Current and 1.010 at Maple Creek, so the edge of the shadow's close to Swift Current.
- **The universe's age at redshift 14.44:** 283 million years, against NASA's 280.

**Common knowledge, not looked up one by one:** most of the rest, including planets' sizes, star temperatures, and the history. Star lives and light come from simple power rules. Prices in lesson `gear` are rough.

## Keeping it current

- **When it happens:** Artemis III and IV, Mars sample return, Europa Clipper (2030) and Juice (2031), the last TRAPPIST-1 results (`worlds`), DESI (`darkside`), and the farthest galaxy (`bang`)
- **Now and then:** the counts of planets, moons and gravitational waves
- **Eclipses** in `worlds.js` run to 2045

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `astronomy-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its sky tools use Saskatchewan's clocks,** which never change. "Somewhere else" asks for the hours from UTC.
- **Its eclipses are worked out for Regina,** and stop at 2045.
- **The Cree star stories are credited to Wilfred Buck:** keep that.
