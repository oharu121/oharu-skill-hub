# Plan: Add a cherry blossom to the fan logo

**Status:** Completed
**Date:** 2026-12-27

## Context

v0.3.0 gave the hub its own logo: five white blades on a blue disc, held together by a plain white dot at the pivot. The oharu site logos share a cherry blossom motif: the home page uses the character 桜 (sakura), the money blog has a blossom on its coin, and the tech blog has a petal. The fan had none, so nothing in the mark itself tied the hub to the rest of the family.

## Approach

The blossom had to join the fan without costing it its silhouette, because the fan is what makes the mark readable as a browser tab icon. Six ways of adding it were drawn and compared: a loose petal beside the fan, one blade replaced by a petal, all five blades shaped as petals, a petal cut out of the fan, a single petal on the pivot, and a whole blossom on the pivot.

The whole blossom on the pivot won. The pivot is already a separate round shape, so a flower fits there without touching the blades, and five petals echo the five blades. The single petal was the closest alternative.

A blossom needs more room than a dot to be readable, so the pivot moves up a little and the blades start further from it and end sooner. The blade count, the spread and the parallel gap between blades are unchanged. At 16px the petals merge into a small white cluster, which is accepted: the fan still reads clearly at that size, and the blossom is visible in the header logo.

## Changes

1. **Generator.** `scripts/brand/build-brand.mjs` draws the pivot as five copies of one notched petal path, each rotated by 72 degrees, instead of a circle. `PIVOT_RADIUS` is gone. `PIVOT_Y` goes from 285 to 235, `INNER` from 215 to 255 and `OUTER` from 590 to 560.
2. **Generated assets.** `pnpm brand:build` rewrote `public/favicon.svg` and the two header lockups, `lockup-light.svg` and `lockup-dark.svg`. Their file names and sizes are unchanged, so `astro.config.mjs` and the header styles needed no edit.

## Files Modified

| File | Change |
| ---- | ------ |
| [scripts/brand/build-brand.mjs](https://github.com/oharu121/oharu-skill-hub/blob/main/scripts/brand/build-brand.mjs) | Draws a cherry blossom at the pivot and makes room for it |
| [public/favicon.svg](https://github.com/oharu121/oharu-skill-hub/blob/main/public/favicon.svg) | Regenerated |
| [src/assets/brand/lockup-light.svg](https://github.com/oharu121/oharu-skill-hub/blob/main/src/assets/brand/lockup-light.svg) | Regenerated |
| [src/assets/brand/lockup-dark.svg](https://github.com/oharu121/oharu-skill-hub/blob/main/src/assets/brand/lockup-dark.svg) | Regenerated |
| [CHANGELOG.md](https://github.com/oharu121/oharu-skill-hub/blob/main/CHANGELOG.md) | v0.3.1 section |
| [package.json](https://github.com/oharu121/oharu-skill-hub/blob/main/package.json) | Version 0.3.1 |

## Guard Rails

| Scenario | Behavior |
| -------- | -------- |
| The icon is shown at 16px in a browser tab | The petals merge into a small cluster; the five blades stay separate |
| The header is shown in the dark theme | `lockup-dark.svg` has the same fan with a white wordmark |
| Someone edits an SVG by hand | The next `pnpm brand:build` overwrites it; the generator is the source |

## Verification

1. Run `pnpm brand:build` and confirm `git status` shows no change to the three SVG files.
2. Run `pnpm build` and confirm it finishes without warnings.
3. Run `pnpm preview`, then check the header in both themes, on the English and Japanese pages, at desktop and phone widths.

## Breaking Changes

None
