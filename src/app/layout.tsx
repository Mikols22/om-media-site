import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import BreathingIntro from "@/components/BreathingIntro";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import { buildOrganizationSchema } from "@/lib/organizationSchema";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import { OG_IMAGE } from "@/lib/ogImage";

// Display face for headlines. High-contrast editorial serif — the thing that
// stops the site reading as a default Next.js scaffold, which Geist does on
// sight. Only 400 weight exists, which suits the hero: luxury headlines are
// set light and large, not bold and tight.
const displaySerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

// Body face. Quiet modern grotesque with slightly open counters; carries small
// text and UI without competing with the serif.
const bodySans = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Fallback only — every page sets its own title and description.
  title: {
    default: "OM Media | Photography, Video & Social Media | Doylestown, PA",
    template: "%s",
  },
  description:
    "OM Media is a photography, video, and social media agency in Doylestown, PA, serving real estate, hospitality, golf, and design brands.",
  openGraph: {
    siteName: "OM Media",
    locale: "en_US",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displaySerif.variable} ${bodySans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black">
        {/* Brand-level entity. Per-page LocalBusiness schema describes the
            individual service offerings and references this organization. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildOrganizationSchema()),
          }}
        />
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
        <BreathingIntro />
        <Analytics />
      </body>
    </html>
  );
}
