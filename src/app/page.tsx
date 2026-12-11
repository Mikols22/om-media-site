import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";
import { OG_IMAGE } from "@/lib/ogImage";

const title =
  "OM Media | Real Estate, Hospitality & Brand Photography and Video";
const description =
  "OM Media is a photography, video, and social media agency in Doylestown, PA, producing content for real estate, hospitality, golf, and design brands across Bucks County, Philadelphia, and beyond.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", images: [OG_IMAGE] },
};

export default function Home() {
  return <HomeContent />;
}
