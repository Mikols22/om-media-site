import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndustryPage, { industryMetadata, isIndustrySlug } from "@/components/IndustryPage";
import { LANDING_PAGE_HREFS } from "@/content/industries";
import { portfolioImages } from "@/content/portfolioImages";

// Only known categories are served; anything else 404s instead of rendering
// a 200 "Gallery coming soon" soft-404. Categories with a landing URL
// (/hospitality, /golf) are excluded here — next.config.ts redirects their
// /portfolio/* paths to the landing URL before this route is reached.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(portfolioImages)
    .filter((slug) => !(slug in LANDING_PAGE_HREFS))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return industryMetadata(slug);
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isIndustrySlug(slug)) notFound();
  return <IndustryPage slug={slug} />;
}
