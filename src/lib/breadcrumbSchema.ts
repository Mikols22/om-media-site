import { SITE_URL } from "@/lib/site";

/**
 * BreadcrumbList JSON-LD. Pass the trail without the home crumb — it's
 * prepended here. Paths are site-relative, e.g. "/blog".
 */
export function buildBreadcrumbSchema(
  trail: { name: string; path: string }[],
) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
