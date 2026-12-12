import type { Metadata } from "next";
import BookingFlow from "@/components/BookingFlow";
import { ogCard } from "@/lib/ogImage";

const title = "Book a Shoot | OM Media";
const description =
  "Build your shoot: choose packages and add-ons, pick a date, and schedule your OM Media photo and video team.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/book" },
  openGraph: { title, description, type: "website", images: ogCard("Book a shoot", "Tell us what you are working on and we will come back with next steps.") },
};

export default function BookShootPage() {
  return (
    <main className="min-h-screen bg-black pb-12 pt-24 lg:pt-[120px]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-white">Book Your Shoot</h1>
          <p className="text-lg text-gray-400">
            Select your packages, add-ons, and schedule your media team.
          </p>
        </div>

        <BookingFlow />
      </div>
    </main>
  );
}
