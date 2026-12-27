/*
 * Regenerates the brand artwork. The outputs are committed; this script is how
 * they are reproduced, not part of the site build.
 *
 *   public/favicon.svg                 the fan alone
 *   src/assets/brand/lockup-light.svg  fan + "oharu skill hub", ink for light pages
 *   src/assets/brand/lockup-dark.svg   the same, ink for dark pages
 *
 * Run: pnpm brand:build   (needs `uv` on PATH; the font is fetched on first run)
 *
 * The mark is a folding fan on a round disc: many blades held by one pivot, for
 * a collection of skills with one home. The pivot is a cherry blossom, the
 * motif shared by the oharu logos, and the disc is their shared shape. The
 * wordmark is outlined from Fraunces, also shared, so its text is fixed here.
 * Starlight keeps the localised site title in the header link for screen readers.
 */

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '../..');
const FONT_DIR = join(HERE, '.fonts');

/** Fetched on demand rather than committed. SIL OFL. `.fonts/` is gitignored. */
const FONT_FILE = 'Fraunces.ttf';
const FONT_URL =
	'https://github.com/google/fonts/raw/main/ofl/fraunces/Fraunces%5BSOFT,WONK,opsz,wght%5D.ttf';

const WORDMARK = 'oharu skill hub';

/** The disc keeps this colour in both themes: at least 3:1 against either header. */
const BLUE = '#2f6fc4';
/**
 * The lockup is loaded through <img>, where `currentColor` cannot reach the
 * page, so each theme gets its own file. These are the values of Starlight's
 * `--sl-color-white`, its strongest text colour, in each theme.
 */
const INK = { light: '#17181c', dark: '#ffffff' };

/* ---------------- the fan, on a 1000-unit disc centred on the origin ---------------- */

const BLADES = 5;
const SPREAD = 104; // degrees from the first blade's outer edge to the last one's
const PIVOT_Y = 235; // the blades turn around this point, below the disc's centre
const INNER = 255; // the blades start here, measured from the pivot
const OUTER = 560; // and end here
const GAP = 54; // parallel gap between blades; just under 1px in a 16px icon

const DEG = Math.PI / 180;
const at = (radius, angle) =>
	`${Math.round(radius * Math.sin(angle * DEG))} ${Math.round(PIVOT_Y - radius * Math.cos(angle * DEG))}`;
/** The angle that covers half a gap at `radius`, so the gap keeps one width along its length. */
const inset = (radius) => Math.asin(GAP / 2 / radius) / DEG;

const blades = Array.from({ length: BLADES }, (_, i) => {
	const step = SPREAD / BLADES;
	const start = -SPREAD / 2 + i * step;
	// The fan's two outermost edges have no neighbour, so no gap.
	const left = (radius) => start + (i > 0 ? inset(radius) : 0);
	const right = (radius) => start + step - (i < BLADES - 1 ? inset(radius) : 0);
	return (
		`M${at(INNER, left(INNER))}L${at(OUTER, left(OUTER))}` +
		`A${OUTER} ${OUTER} 0 0 1 ${at(OUTER, right(OUTER))}L${at(INNER, right(INNER))}` +
		`A${INNER} ${INNER} 0 0 0 ${at(INNER, left(INNER))}Z`
	);
}).join('');

/** One petal of the blossom on the pivot, pointing straight up from it, notch at the tip. */
const PETAL = 'M0 -30C-40 -62 -90 -139 -30 -205L0 -167L30 -205C90 -139 40 -62 0 -30Z';
const PETALS = 5;
const blossom = Array.from(
	{ length: PETALS },
	(_, i) => `<path transform="rotate(${(i * 360) / PETALS})" d="${PETAL}"/>`,
).join('');

const fan =
	`<circle r="500" fill="${BLUE}"/>` +
	`<path fill="#fff" d="${blades}"/><g transform="translate(0 ${PIVOT_Y})" fill="#fff">${blossom}</g>`;

/* ---------------- favicon ---------------- */

writeFileSync(
	join(REPO, 'public/favicon.svg'),
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-500 -500 1000 1000">${fan}</svg>\n`,
);

/* ---------------- lockups, in the wordmark's 1000-unit em ---------------- */

const fontPath = join(FONT_DIR, FONT_FILE);
if (!existsSync(fontPath)) {
	mkdirSync(FONT_DIR, { recursive: true });
	console.log(`fetching ${FONT_FILE} …`);
	execFileSync('curl', ['-sSL', '--fail', FONT_URL, '-o', fontPath], { stdio: 'inherit' });
}

const [word] = JSON.parse(
	execFileSync('uv', ['run', '--with', 'fonttools', '--with', 'uharfbuzz', 'python', 'outline.py'], {
		cwd: HERE,
		env: { ...process.env, LOGO_FONT_DIR: FONT_DIR },
		input: JSON.stringify([
			{
				id: 'word',
				font: FONT_FILE,
				text: WORDMARK,
				axes: { wght: 700, WONK: 1, SOFT: 0, opsz: 144 },
			},
		]),
		encoding: 'utf8',
	}),
);

/** At header size one unit is about 0.03px, so rounding is invisible and shortens the paths. */
const letters = word.d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n))));

const DISC = 840; // disc diameter; a little taller than the letters
const SPACE = 200; // between the disc and the first letter
/** Starlight stretches a logo to the header's inner height; this margin sets the drawn size. */
const MARGIN = 130;

const { x0, y0, w, h } = word.bbox;
const middle = y0 + h / 2;
const top = Math.round(middle - DISC / 2 - MARGIN);
const width = Math.ceil(DISC + SPACE + w);
const height = DISC + 2 * MARGIN;

for (const [theme, ink] of Object.entries(INK)) {
	writeFileSync(
		join(REPO, `src/assets/brand/lockup-${theme}.svg`),
		`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 ${top} ${width} ${height}">` +
			`<g transform="translate(${DISC / 2} ${Math.round(middle)}) scale(${DISC / 1000})">${fan}</g>` +
			`<path transform="translate(${Math.round(DISC + SPACE - x0)} 0)" fill="${ink}" d="${letters}"/></svg>\n`,
	);
}

console.log(`favicon.svg and two lockups written; lockup is ${width} × ${height} units`);
