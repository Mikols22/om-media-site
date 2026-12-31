import type { Metadata } from "next";
import { redirect } from "next/navigation";
import CreatorForm from "@/components/CreatorForm";
import { CREATOR_APPLICATIONS_OPEN } from "@/content/creatorApplications";
import { ogCard } from "@/lib/ogImage";

const title = "Become a Creator | OM Media";
const description =
  "Apply to join OM Media's network of elite videographers, editors, and creative professionals.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/creators" },
  openGraph: {
    title,
    description,
    type: "website",
    images: ogCard("Become a creator", "Shoot with OM Media across Bucks County and Philadelphia."),
  },
};

export default function CreatorsPage() {
  if (!CREATOR_APPLICATIONS_OPEN) redirect("/");

  return (
    <main className="min-h-screen bg-black pt-24 lg:pt-[120px]">
      <CreatorForm headingLevel="h1" />
    </main>
  );
}
