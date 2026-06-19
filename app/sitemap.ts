import type { MetadataRoute } from "next";

const siteUrl = "https://www.happypointcard.com";

const routes = [
  "/page/main/index.spc",
  "/page/presentation/point.spc",
  "/page/presentation/membership.spc",
  "/page/presentation/app.spc",
  "/page/presentation/card.spc",
  "/page/presentation/brand.spc",
  "/page/alliance/corporation.spc",
  "/page/alliance/card.spc",
  "/page/store/search.spc",
  "/page/customer/faq.spc",
  "/page/customer/qna.spc",
  "/page/customer/notice-list.spc",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-06-17T00:00:00+09:00");

  return routes.map((route, index) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : 0.72,
  }));
}
