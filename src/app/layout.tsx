import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import { buildOrganizationSchema } from "@/lib/organizationSchema";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import { OG_IMAGE } from "@/lib/ogImage";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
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
        <Analytics />
      </body>
    </html>
  );
}
