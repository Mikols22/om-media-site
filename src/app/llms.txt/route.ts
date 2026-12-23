import { blogPosts } from "@/content/blog";
import { industryItems, LANDING_PAGE_HREFS } from "@/content/industries";
import { LOCAL_BUSINESS_INFO, LOCAL_SERVICE_AREAS } from "@/content/localSeo";
import { portfolioCategoryContent } from "@/content/portfolioCategories";
import { serviceLines } from "@/content/services";
import { SITE_URL } from "@/lib/site";

/**
 * /llms.txt — the plain-text summary of this site for AI assistants and
 * crawlers, in the emerging llms.txt convention.
 *
 * Generated from the same content the pages render rather than hand-written,
 * so a new service line, blog post or portfolio category appears here without
 * anyone remembering to update it. Hand-maintained copies of this file go
 * stale within a month and then quietly misinform.
 *
 * It answers the questions an assistant is actually asked about a business —
 * who they are, where they work, what they sell, how to reach them — and then
 * links out, rather than trying to be the whole site in one file.
 */
export const dynamic = "force-static";

function line(name: string, path: string, note?: string) {
  return `- [${name}](${SITE_URL}${path})${note ? `: ${note}` : ""}`;
}

export function GET() {
  const { name, phoneDisplay, email, streetAddress, addressLocality, addressRegion, postalCode } =
    LOCAL_BUSINESS_INFO;

  const categories = industryItems.map((item) => {
    const path =
      LANDING_PAGE_HREFS[item.slug as keyof typeof LANDING_PAGE_HREFS] ??
      `/portfolio/${item.slug}`;
    const intro = portfolioCategoryContent[item.slug]?.intro;
    return line(item.title, path, intro?.split(" — ")[0]?.split(". ")[0]);
  });

  const body = `# OM Media

> ${name} is a photography, video and social media production company in ${addressLocality}, ${addressRegion}, working with real estate, home builders and developers, hospitality, golf, interior design and food & beverage clients. Founded 2017.

OM Media produces listing and architectural photography; community, model-home
and construction photography and film for real estate developers (Ryan Homes,
NV Homes, Larken Associates) and luxury custom home builders (Zaveta Custom
Homes, Fairhaven Custom Homes, Worthington & Shagen); hospitality and golf
campaigns; brand and content shoots; social media management; and podcast
production. Its photography of clients' projects has been published in
Architectural Digest, Dwell, The New York Times and Bucks County Magazine. The studio is in ${addressLocality}, with a second location in
Haddonfield, NJ, and the team travels for projects.

## Contact

- Address: ${streetAddress}, ${addressLocality}, ${addressRegion} ${postalCode}
- Phone: ${phoneDisplay}
- Email: ${email}
- Enquiries: ${SITE_URL}/contact
- Book a shoot: ${SITE_URL}/book

## Service area

${LOCAL_SERVICE_AREAS.join(", ")}. Developer, hospitality and golf work travels nationally and internationally.

## Services

${serviceLines.map((s) => line(s.name, `/services/${s.slug}`, s.summary)).join("\n")}

## Portfolio

${categories.join("\n")}

## Writing

${blogPosts.map((p) => line(p.title, `/blog/${p.slug}`, p.description)).join("\n")}

## Also

${[
  line("About", "/about", "Company background, founder, press"),
  line("The Studio", "/studio", "Doylestown studio, headshots and podcast space"),
  line("FAQ", "/faq", "Pricing, turnaround, licensing, travel, drone certification"),
  line("Full sitemap", "/sitemap.xml"),
].join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
