import { writeFileSync } from "node:fs";
import { siteConfig } from "../src/config/site";

const baseUrl = `https://${siteConfig.domain}`;
const staticRoutes = ["/", "/about", "/privacy", "/terms", "/refund", "/license", "/download"];
const seriesRoutes = siteConfig.series.map((series) => `/series/${series.slug}`);
const titleRoutes = siteConfig.titles.map((title) => `/titles/${title.slug}`);
const bundleRoutes = siteConfig.series.flatMap((series) => (series.bundle ? [`/bundles/${series.bundle.slug}`] : []));
const routes = [...staticRoutes, ...seriesRoutes, ...titleRoutes, ...bundleRoutes];
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url><loc>${baseUrl}${route}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`;
writeFileSync("public/sitemap.xml", xml);
