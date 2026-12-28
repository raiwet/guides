# Web Development Guide

How to build websites, from nothing, with raiwet.ca as the example: how the web works, HTML, CSS, JavaScript, how the site and its tools are put together, doing it well, getting it online, and where to go next.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** try code, Shortcuts and Excel in JavaScript, error messages, regular expressions, checking HTML and JSON, starting a page, which tag, which CSS rule wins, box sizes, flex and grid, contrast, colour schemes, sizes that grow, web addresses, load times, security policies, schedules, Git commands, server answers, a checklist, and the words

It links to other guides rather than repeating them: bits, networks and encryption to Computer Science, and SQL to Databases.

Live at **[raiwet.ca/guides/web-development](https://raiwet.ca/guides/web-development/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/web-development/index.html` | The page, and the Guide |
| `docs/web-development/assets/css/style.css` | This guide's own colours |
| `docs/web-development/assets/js/web.js` | The working parts: selectors, colours, sizes, HTML and JSON checkers, patterns, addresses, cron and policies |
| `docs/web-development/assets/js/facts.js` | What’s looked up: Shortcuts and Excel in JavaScript, errors, tags, Git, server answers, the checklist and words |
| `docs/web-development/assets/js/figures.js` | The drawings, and the small real pages |
| `docs/web-development/assets/js/practice.js` | The kinds of practice problem |
| `docs/web-development/assets/js/explorers.js` | What you play with in the lessons |
| `docs/web-development/assets/js/lessons.js` | The lessons, in order |
| `docs/web-development/assets/js/app.js` | The tools, with “Code playground” |
| `docs/web-development/assets/js/finder.js` | Tries a pattern on some text, where it can be stopped |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Typed numbers are read by `docs/assets/js/amounts.js`.

## Before relying on it

- **What runs in "Try it" is for learning,** and passing its checkers doesn't make a page secure or accessible.

## Where it comes from

Looked up in December 2026:

- **Accessibility problems:** WebAIM Million, February 2026: 95.9% of home pages had some, and 83.9% had low contrast text.
- **Page weight:** Web Almanac 2025 (HTTP Archive), with a median of 2,164 KB on mobile.
- **Core Web Vitals:** 2.5 s, 200 ms and 0.1 (web.dev).
- **Temporal:** Firefox 139 (May 2025), Chrome 144 (January 2026) and Safari 27.3 (December 14, 2026).
- **TypeScript 7:** July 8, 2026, written in Go, 8 to 12 times faster (Microsoft).
- **GitHub Pages limits:** 1 GB, 100 GB a month, and not for running a business (GitHub's documentation).
- **Actions schedules:** `timezone` since March 2026 (GitHub's changelog). The 5-minute least and the 60 days are from its documentation.
- **AI at work:** 66% of those who answered (Stack Overflow's survey, 2026).
- **Disability:** 27% of Canadians 15 and older in 2022 (Statistics Canada).
- **raiwet.ca:** read from its own repos on December 25, 2026: `nav.js`, `scheme.js`, the resume's `deploy.yaml`, the playlist importer and the Journal.

The rest is general knowledge. Selector scores are tested against the examples in the W3C's Selectors standard, and contrast against WCAG's. The load times, photo sizes and "checkers find about a third" are rough.

To check again:

- **Each spring:** WebAIM's numbers (`contrast` lesson). **Each January:** the Web Almanac's (`speed`, the `load` tool)
- **raiwet.ca's own parts** (the lessons under "raiwet.ca, taken apart"), whenever the site changes: twelve schemes, the order they come in, and saving to a Sheet
- **Now and then:** Actions versions in the `robots` lesson, and which frameworks people use

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `web-development-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its lessons under "raiwet.ca, taken apart" describe how the site works.** When that changes (saving, the colours, the shared files), change them too.
- **"Try it" runs what people type** in a sandboxed frame that allows no requests. That's the only reason for `'nonce-play'` in its policy: don't copy it to another tool, and never put what's typed into this page's own HTML.
- **Patterns are tried in a worker** (`finder.js`), so a bad one can be stopped. An iPhone may give up on one and say nothing was found; the tool says so.
