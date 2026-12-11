import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";

const ROUTES = ["/", "/bio", "/contact", "/terms"];

// Netlify sets URL to the site's primary address at build time.
// When it is present, add absolute SEO tags and emit sitemap.xml + robots.txt.
function siteMeta() {
  const site = (process.env.URL || process.env.SITE_URL || "").replace(/\/$/, "");
  return {
    name: "site-meta",
    transformIndexHtml() {
      if (!site) return [];
      return [
        { tag: "link", attrs: { rel: "canonical", href: `${site}/` }, injectTo: "head" },
        { tag: "meta", attrs: { property: "og:url", content: `${site}/` }, injectTo: "head" },
        {
          tag: "meta",
          attrs: { property: "og:image", content: `${site}/og-image.jpg` },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { name: "twitter:image", content: `${site}/og-image.jpg` },
          injectTo: "head",
        },
      ];
    },
    generateBundle() {
      const robots = ["User-agent: *", "Allow: /"];
      if (site) {
        robots.push(`Sitemap: ${site}/sitemap.xml`);
        const urls = ROUTES.map((r) => `  <url><loc>${site}${r}</loc></url>`).join("\n");
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        });
      }
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots.join("\n") + "\n" });
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    imagetools(),
    siteMeta(),
  ],
});
