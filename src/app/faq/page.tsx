import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { allFaqItems, faqSections } from "@/content/faq";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { buildFaqSchema } from "@/lib/faqSchema";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { ogCard } from "@/lib/ogImage";

const PATH = "/faq";
const title =
  "Frequently Asked Questions | Pricing, Turnaround & Licensing | OM Media";
const description =
  "Answers on OM Media's photography and video pricing, turnaround times, licensing, travel, drone certification, and how to book a shoot in Doylestown and Bucks County, PA.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: { title, description, type: "website", images: ogCard("Questions, answered", "How we work, what to expect, and what you get back.") },
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-black pb-32 pt-40 lg:pt-52">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqSchema(allFaqItems)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildLocalBusinessSchema({
              path: PATH,
              serviceName: "Photography and Video Production",
              description,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([{ name: "FAQ", path: PATH }]),
          ),
        }}
      />

      <div className="mx-auto max-w-4xl px-6 lg:px-12">
        <header>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            Frequently Asked Questions
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-[-0.02em] text-white lg:text-6xl">
            The things people ask before they book
          </h1>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-neutral-400">
            Pricing, turnaround, licensing, travel, and what shoot day actually
            looks like. If your question isn&apos;t here, ask us directly — we
            answer the same way in person.
          </p>
        </header>

        <div className="mt-20">
          <FaqAccordion sections={faqSections} />
        </div>

        <div className="mt-24 border-t border-white/10 pt-12">
          <h2 className="text-2xl font-bold tracking-[-0.01em] text-white">
            Still have a question?
          </h2>
          <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-neutral-400">
            Tell us about the property or the project and we&apos;ll tell you
            what it takes, what it costs, and when we could shoot it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="bg-white px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition-colors duration-300 hover:bg-neutral-200"
            >
              Get in touch
            </Link>
            <Link
              href="/book"
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 transition-colors duration-300 hover:text-white"
            >
              Book a shoot
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
