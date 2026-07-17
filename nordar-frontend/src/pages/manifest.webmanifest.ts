import type { APIRoute } from "astro";
import { getSiteUrl, siteConfig } from "../lib/seo";

export const prerender = false;

export const GET: APIRoute = () => {
  const siteUrl = getSiteUrl();
  const iconUrl = siteUrl ? `${siteUrl}/favicon.svg` : "/favicon.svg";

  const manifest = {
    name: siteConfig.siteName,
    short_name: siteConfig.siteName,
    description: siteConfig.description,
    lang: siteConfig.language,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f0e8",
    theme_color: siteConfig.themeColor,
    icons: [
      {
        src: iconUrl,
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };

  return new Response(JSON.stringify(manifest), {
    headers: {
      "Content-Type": "application/manifest+json; charset=utf-8",
    },
  });
};
