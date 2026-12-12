import type { Metadata } from "next";
import { ogCard } from "@/lib/ogImage";

/**
 * A discovery call, on a URL worth sharing.
 *
 * The scheduler itself lives in the CRM at crm.om-media.com/call/oscar. This
 * page exists because that URL is a booking widget on a different host: it
 * carries no context about what the call is for, and a bare link to a
 * scheduling tool asks a stranger to commit before they know what they are
 * committing to.
 *
 * The CRM page has its own social tags now too (app/call/[slug]/page.tsx over
 * there), so the raw link previews properly when it gets shared directly —
 * which it will be, because it is the one someone copies out of a calendar
 * invite.
 */
const BOOKING_URL = "https://crm.om-media.com/call/oscar";

const title = "Book a discovery call";
const description =
  "A short call with Oscar about your project — what you are working on, what the content needs to do, and whether OM Media is the right fit.";

export const metadata: Metadata = {
  title: `${title} | OM Media`,
  description,
  alternates: { canonical: "/call" },
  openGraph: {
    title,
    description,
    type: "website",
    images: ogCard(title, "A short call with Oscar about your project."),
  },
};

const COVERS = [
  "What you are working on, and what the content has to achieve",
  "Where your marketing is doing well and where it is quiet",
  "What a shoot or a monthly package would actually look like for you",
  "Rough timing and budget, so nobody wastes a second conversation",
];

export default function CallPage() {
  return (
    <main className="bg-black">
      <div className="mx-auto max-w-3xl px-6 py-28 lg:px-12 lg:py-36">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">
          Discovery call
        </p>
        <h1 className="mt-6 font-display text-4xl leading-[1.03] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
          Let&rsquo;s talk about the work
        </h1>
        <p className="mt-8 text-lg font-light leading-relaxed text-white/75">
          {description}
        </p>
        <p className="mt-5 text-lg font-light leading-relaxed text-white/75">
          No deck, no pitch. If we are not the right people for it we will say
          so and point you somewhere better.
        </p>

        <section className="mt-16 border-t border-white/10 pt-10">
          <h2 className="text-[11px] uppercase tracking-[0.28em] text-white/45">
            What we cover
          </h2>
          <ul className="mt-6 space-y-4">
            {COVERS.map((item) => (
              <li key={item} className="flex gap-4 text-white/70">
                <span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-white/30" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <a
          href={BOOKING_URL}
          className="mt-14 inline-block border border-white/30 px-10 py-4 text-[11px] uppercase tracking-[0.28em] text-white transition-colors hover:border-white"
        >
          Pick a time
        </a>
        <p className="mt-5 text-sm text-white/40">
          Opens our scheduling page. Pick any slot that suits you.
        </p>
      </div>
    </main>
  );
}
