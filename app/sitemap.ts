import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/seo";
import { getAllPosts } from "./data/posts";
import { getAllWork, PAGE_SIZE } from "./data/work";
import { contentDate, latestContentDate } from "./lib/dates";

export default function sitemap(): MetadataRoute.Sitemap {
  const work = getAllWork();
  const posts = getAllPosts();
  const workDates = work.map((item) => item.publishedAt);
  const postDates = posts.map((post) => post.updated ?? post.date);
  const siteUpdated = latestContentDate([...workDates, ...postDates]);
  const workUpdated = latestContentDate(workDates);
  const postsUpdated = latestContentDate(postDates);
  const workPages = Math.ceil(work.length / PAGE_SIZE);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: siteUpdated, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE_URL}/services`,
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: workUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/certificates`,
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: postsUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ai-automation-bali`,
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/ai-developer-bali`,
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/n8n-consultant`,
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/ai-automation-developer-bali`,
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const workPageRoutes: MetadataRoute.Sitemap =
    workPages > 1
      ? Array.from({ length: workPages - 1 }, (_, index) => ({
          url: `${SITE_URL}/work?page=${index + 2}`,
          lastModified: workUpdated,
          changeFrequency: "weekly" as const,
          priority: 0.5,
        }))
      : [];

  const workRoutes: MetadataRoute.Sitemap = work.map((item) => ({
    url: `${SITE_URL}/work/${item.slug}`,
    lastModified: contentDate(item.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: contentDate(post.updated ?? post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...workPageRoutes, ...workRoutes, ...blogRoutes];
}
