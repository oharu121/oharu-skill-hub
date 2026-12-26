# Plan: Add the folding fan logo

**Status:** Completed
**Date:** 2026-12-26

## Context

The hub launched with Starlight's default star as its favicon and the site title as plain text in the header. Nothing on the page tied it to the author's other sites, and a browser tab showed the same icon as many other Starlight sites.

The home page carries a vermilion round seal bearing 桜, and the money blog has a gold coin bearing a cherry blossom. The hub needed a mark that fits beside those two and is still easy to tell apart from them in a row of browser tabs.

## Approach

Seven ideas were compared: a folding fan, a furoshiki bundle, a blossom made of spanners, a seal bearing 技 ("skill"), a tiered box, a tool chest, and a wordmark with no mark. Each was judged first at 16px, the size of a browser tab icon. The folding fan was picked because its shape stays clear at that size, and because many blades held by one pivot say "a collection with one home".

The fan sits on a round disc and the name is set in Fraunces, both shared with the other sites. Blue keeps it apart from vermilion and gold, suits the hub's blue links, and has a contrast of at least 3:1 against both the light and the dark header. Teal was considered too and went to the tech blog.

The header uses Starlight's own `logo` option rather than a component override, so the header keeps receiving Starlight's updates. The option loads the artwork through `<img>`, where an SVG cannot read the page's text colour, so there is one file per theme.

The artwork is drawn by a script from constants and from the outlines of the typeface, so it can be adjusted and reproduced.

## Changes

1. **`scripts/brand/build-brand.mjs`**, run as `pnpm brand:build`, draws the fan and writes the favicon and the two header lockups. It downloads Fraunces on first use into the gitignored `scripts/brand/.fonts/` and needs `uv` on the path.
2. **`scripts/brand/outline.py`** converts text to outlines with correct kerning. It is the same helper the money blog uses.
3. **`astro.config.mjs`** sets `logo` with `light`, `dark` and `replacesTitle: true`. Starlight then hides the title visually and keeps it as screen-reader text in the page's language.
4. **`public/favicon.svg`** is the fan alone. Starlight already reads this path by default.
5. **`README.md`** lists the new command and directory.

## Files Modified

| File | Change |
| ---- | ------ |
| [scripts/brand/build-brand.mjs](https://github.com/oharu121/oharu-skill-hub/blob/main/scripts/brand/build-brand.mjs) | New: draws the favicon and header lockups |
| [scripts/brand/outline.py](https://github.com/oharu121/oharu-skill-hub/blob/main/scripts/brand/outline.py) | New: turns text into outlines |
| [src/assets/brand/lockup-light.svg](https://github.com/oharu121/oharu-skill-hub/blob/main/src/assets/brand/lockup-light.svg), [lockup-dark.svg](https://github.com/oharu121/oharu-skill-hub/blob/main/src/assets/brand/lockup-dark.svg) | New: header logo, one per theme |
| [public/favicon.svg](https://github.com/oharu121/oharu-skill-hub/blob/main/public/favicon.svg) | The fan replaces Starlight's star |
| [astro.config.mjs](https://github.com/oharu121/oharu-skill-hub/blob/main/astro.config.mjs) | `logo` option |
| [package.json](https://github.com/oharu121/oharu-skill-hub/blob/main/package.json) | `brand:build` script, version 0.3.0 |
| [.gitignore](https://github.com/oharu121/oharu-skill-hub/blob/main/.gitignore) | Ignores the downloaded font |
| [README.md](https://github.com/oharu121/oharu-skill-hub/blob/main/README.md) | New command and directory |
| [CHANGELOG.md](https://github.com/oharu121/oharu-skill-hub/blob/main/CHANGELOG.md) | v0.3.0 entry |

## Guard Rails

| Scenario | Behavior |
| -------- | -------- |
| A 320px phone | The logo narrows to fit beside the search and menu buttons, and the page does not scroll sideways |
| A Japanese page | The artwork reads "oharu skill hub" in both languages. Screen readers get "Oharu スキルハブ" |
| The site is renamed | The wordmark is an outline, so its text has to change in the generator |
| Starlight changes its header height | The logo scales with the header, because Starlight sets its height |

## Verification

1. `pnpm brand:build`, then `git diff --exit-code public/favicon.svg src/assets/brand` reproduces the committed artwork.
2. `pnpm build` passes.
3. `pnpm preview`, then open `/skills/logo/` and `/ja/skills/logo/` at 320px, 375px and 1200px in the light and dark themes.

## Breaking Changes

None.
