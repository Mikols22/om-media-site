import IndustryPage, { industryMetadata } from "@/components/IndustryPage";

// Content lives in portfolioCategories.ts ("hospitality"); this route only
// gives the category its landing URL. /portfolio/hospitality redirects here.
export const metadata = industryMetadata("hospitality");

export default function HospitalityPage() {
  return <IndustryPage slug="hospitality" />;
}
