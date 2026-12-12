import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Archivo, Archivo_Black } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import { buildOrganizationSchema } from "@/lib/organizationSchema";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import { OG_IMAGE } from "@/lib/ogImage";

// OM Media's brand face. One weight exists, and it is a heavy grotesque, so
// everything set in it has to be given air: see the tracking on the hero.
// Crammed up with negative letter-spacing this becomes the startup look it is
// meant to replace.
const displayBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: "400",
});

// Same superfamily as the display face, which is why it sits under it without
// arguing. Variable, so body copy can run light where the headlines are black.
const bodySans = Archivo({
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
      className={`${displayBlack.variable} ${bodySans.variable} h-full antialiased`}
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
        {/* Temporarily unmounted. This threw on hydration and, being in the
            root layout, took every page on the site down with it. It goes back
            in once the animation is fixed and verified in a browser — a
            decorative overlay is never worth an outage. */}
        {/* <BreathingIntro /> */}
        <Analytics />
      </body>
    </html>
  );
}
