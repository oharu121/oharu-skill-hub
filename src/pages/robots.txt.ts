import type { APIRoute } from 'astro';

/** Built from `site` in astro.config.mjs, so the sitemap address follows the host. */
export const GET: APIRoute = ({ site }) =>
	new Response(`User-agent: *
Allow: /

Sitemap: ${new URL('sitemap-index.xml', site).href}
`);
