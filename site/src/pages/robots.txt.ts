import type { APIRoute } from "astro";

// Points crawlers that never see Search Console (Bing, DuckDuckGo) at the sitemap Starlight builds.
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", site).href}\n`,
  );
