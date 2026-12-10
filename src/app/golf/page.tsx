import IndustryPage, { industryMetadata } from "@/components/IndustryPage";

// Content lives in portfolioCategories.ts ("golf-courses"); this route only
// gives the category its landing URL. /portfolio/golf-courses redirects here.
export const metadata = industryMetadata("golf-courses");

export default function GolfPage() {
  return <IndustryPage slug="golf-courses" />;
}
