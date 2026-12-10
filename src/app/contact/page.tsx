import type { Metadata } from "next";
import ContactFlow from "@/components/ContactFlow";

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
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black pt-20 lg:pt-[100px]">
      <ContactFlow />
    </main>
  );
}
