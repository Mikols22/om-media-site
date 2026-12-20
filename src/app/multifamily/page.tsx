import IndustryPage, { industryMetadata } from "@/components/IndustryPage";

// Content lives in portfolioCategories.ts ("communities-multi-family"); this
// route only gives the category its landing URL, named for the search term
// developers use. /portfolio/communities-multi-family redirects here.
export const metadata = industryMetadata("communities-multi-family");

export default function MultifamilyPage() {
  return <IndustryPage slug="communities-multi-family" />;
}
