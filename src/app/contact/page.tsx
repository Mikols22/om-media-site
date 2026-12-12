import type { Metadata } from "next";
import ContactFlow from "@/components/ContactFlow";
import { ogCard } from "@/lib/ogImage";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";

const title = "Contact | OM Media";
const description =
  "Get in touch with OM Media about your next video production, photography, or digital strategy project.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title,
    description,
    type: "website",
    images: ogCard("Contact OM Media", "Photography, film and social for property, hospitality and design."),
  },
};

// The page someone lands on from "photographer near me" carried no
// LocalBusiness data at all — no address, no phone, no service area. That is
// the page where those signals count most.
const localBusinessSchema = buildLocalBusinessSchema({
  path: "/contact",
  serviceName: "Photography and Video Production",
  description,
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Contact", path: "/contact" },
]);

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black pt-24 lg:pt-[120px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactFlow />
    </main>
  );
}
