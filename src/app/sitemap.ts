import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog";
import { CREATOR_APPLICATIONS_OPEN } from "@/content/creatorApplications";
import { projects } from "@/content/projects";
import { LANDING_PAGE_HREFS, industryItems } from "@/content/industries";
import { serviceLines } from "@/content/services";
import { SITE_URL } from "@/lib/site";

// This list is an allowlist: a route absent from it is absent from the
// sitemap. /case-studies/* is deliberately not here and must not be added —
// those pages are for outreach emails and carry a noindex. See
// src/app/case-studies/zaveta/page.tsx for why robots.txt is not involved.
const staticRoutes: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/work", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/studio", changeFrequency: "monthly", priority: 0.7 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.6 },
  { path: "/services", changeFrequency: "monthly", priority: 0.8 },
  { path: "/hospitality", changeFrequency: "monthly", priority: 0.8 },
  { path: "/golf", changeFrequency: "monthly", priority: 0.8 },
  { path: "/multifamily", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.6 },
  ...(CREATOR_APPLICATIONS_OPEN
    ? [{ path: "/creators", changeFrequency: "monthly" as const, priority: 0.5 }]
    : []),
  { path: "/careers/photo-editor", changeFrequency: "weekly", priority: 0.5 },
  { path: "/book", changeFrequency: "monthly", priority: 0.9 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...serviceLines.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      // Flagship local SEO page gets top priority among service pages.
      priority: service.slug === "social-media-management" ? 0.9 : 0.7,
    })),
    // Categories with a landing URL (/hospitality, /golf) are already in
    // staticRoutes; their /portfolio/* paths redirect, so leave them out.
    // Projects: one page per shoot, see src/content/projects.
    ...projects.map((project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Each post uses its own publish date as lastModified rather than "now",
    // so crawlers aren't told every post changed on every deploy.
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(`${post.date}T12:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...industryItems.filter((item) => !(item.slug in LANDING_PAGE_HREFS)).map((item) => ({
      url: `${SITE_URL}/portfolio/${item.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
