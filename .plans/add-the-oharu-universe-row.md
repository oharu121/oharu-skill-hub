# Plan: Add the oharu universe row

**Status:** Completed
**Date:** 2026-12-31

## Context

The hub is one of six sites under oharu121.com: the home page, four blogs (tech, money, life, history) and this one. Together they are called the oharu universe. Until now the only way from the hub to the rest was a small `oharu121.com` link at the bottom of each page, added in v0.2.3. A reader had to go through the home page to find a blog, and nothing said the blogs existed.

The home page now lists all the sites, and the history blog has a footer row that links to each of them. The hub needs the same row, so that a reader can go from it to any other site in one step. The other three blogs are due to get the row as well.

## Approach

The row is a copy of the one in the history blog, adapted for Starlight. Each site keeps its own copy of the list and of the logos, because fetching them during a build would let one site's outage break another site's build.

It replaces the `oharu121.com` link, since the first item in the row, oharu, goes to the same page. The order is the same as on the home page and in the history blog, and the names are in English in both languages. The hub's own entry is marked as the current site and is not a link.

Every site has an English and a Japanese edition, so each link keeps the reader's language and no fallback is needed.

The row differs from the history blog's in two ways. It uses Starlight's colour variables, so it follows the hub's light and dark themes. Its dividing line is above the row, because here the row is the last thing on the page; there it opens a longer footer.

## Changes

1. **The sites.** `src/lib/universe.ts` lists the six sites in order. `universeLinks` returns each one's address in the reader's language and says which is the current site.
2. **The logos.** `src/lib/family-marks.ts` holds each site's logo as a disc colour and paths, copied from that site's favicon.
3. **The footer.** `src/components/Footer.astro` draws the row below Starlight's own footer as a `<nav>` named by its visible heading, "oharu universe". The logos are hidden from screen readers, so each link is read as its name alone.

## Files Modified

| File | Change |
| ---- | ------ |
| [src/lib/universe.ts](https://github.com/oharu121/oharu-skill-hub/blob/main/src/lib/universe.ts) | New: the six sites and their addresses |
| [src/lib/family-marks.ts](https://github.com/oharu121/oharu-skill-hub/blob/main/src/lib/family-marks.ts) | New: the six logos |
| [src/components/Footer.astro](https://github.com/oharu121/oharu-skill-hub/blob/main/src/components/Footer.astro) | The row replaces the `oharu121.com` link |
| [README.md](https://github.com/oharu121/oharu-skill-hub/blob/main/README.md) | `src/lib/` in the project structure |
| [CHANGELOG.md](https://github.com/oharu121/oharu-skill-hub/blob/main/CHANGELOG.md) | v0.4.0 section |
| [package.json](https://github.com/oharu121/oharu-skill-hub/blob/main/package.json) | Version 0.4.0 |

## Guard Rails

| Scenario | Behavior |
| -------- | -------- |
| A reader lands on the 404 page | It keeps Starlight's own footer, without the row |
| A reader searches the hub for "money" or "history" | The row is left out of the search index, so it does not make every page match |
| The screen is 375px wide | The row wraps, and the page does not scroll sideways |
| A site redraws its logo | Its entry in `family-marks.ts` has to be updated by hand, here and in each blog |

## Verification

1. Run `pnpm build` and confirm it finishes without warnings.
2. `grep -c data-universe dist/index.html dist/ja/index.html dist/404.html` prints 1, 1 and 0.
3. Run `pnpm preview`, then check the home page and one skill page in both languages and both themes, at 375px and at desktop width.
4. Search for "money" and confirm that it does not match every page.

## Breaking Changes

None
