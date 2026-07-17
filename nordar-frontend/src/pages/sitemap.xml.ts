import type { APIRoute } from "astro";
import { getSiteUrl } from "../lib/seo";

export const prerender = false;

export const GET: APIRoute = () => {
  const siteUrl = getSiteUrl();

  if (!siteUrl) {
    return new Response("PUBLIC_SITE_URL is not configured", {
      status: 503,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }

  const lastmod = new Date().toISOString();
  const urls = [
    {
      loc: `${siteUrl}/`,
      changefreq: "weekly",
      priority: "1.0",
    },
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ loc, changefreq, priority }) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
