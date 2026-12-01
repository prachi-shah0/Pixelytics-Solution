import type { MetadataRoute } from "next";
import { blogArticles } from "@/lib/blogData";
import { portfolioDemos } from "@/lib/portfolioData";
import { siteConfig } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/services",
    "/services/website-development",
    "/services/web-app-development",
    "/services/ai-solutions",
    "/services/data-analytics",
    "/services/api-integration-maintenance",
    "/industries",
    "/portfolio",
    "/about",
    "/blog",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms-of-service",
  ];

  const dynamicRoutes = [
    ...portfolioDemos.map((d) => `/portfolio/${d.slug}`),
    ...blogArticles.map((a) => `/blog/${a.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.9 : 0.7,
  }));
}
