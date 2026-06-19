import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { dishSlugs } from "@/lib/wine-data";

const BASE_URL = "https://vin-companion-tool.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/guide/hvor-mange-glas-i-en-flaske-vin", changefreq: "monthly", priority: "0.7" },
          ...dishSlugs.map((slug) => ({
            path: `/vin-til/${slug}`,
            changefreq: "monthly",
            priority: "0.8",
          })),
        ];

        const urls = entries
          .map(
            (e) =>
              `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
          )
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
