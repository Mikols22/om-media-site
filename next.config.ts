import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Categories whose canonical page is a landing URL rather than
  // /portfolio/[slug] — keep in sync with LANDING_PAGE_HREFS in
  // src/content/industries.ts.
  async redirects() {
    return [
      { source: "/portfolio/hospitality", destination: "/hospitality", permanent: true },
      { source: "/portfolio/golf-courses", destination: "/golf", permanent: true },
      // Legacy Squarespace paths from oscarmikols.com. Active once that
      // domain points at Vercel — preserves link equity on the old URLs.
      { source: "/blog-1/a-speakeasy-downstairs-inside-a-lower-level-renovation-by-lakeside-custom-homes-amp-renovations", destination: "/blog/a-speakeasy-downstairs-lakeside-custom-homes-renovation", permanent: true },
      { source: "/blog-1/why-reputation-is-everything-ben-maurer-on-building-a-trades-business-that-lasts", destination: "/blog/ben-maurer-building-a-trades-business-that-lasts", permanent: true },
      { source: "/blog-1/what-separates-a-great-remodel-from-an-expensive-mistake-stephen-turbyfill-on-the-om-home-show", destination: "/blog/stephen-turbyfill-great-remodel-vs-expensive-mistake", permanent: true },
      { source: "/blog-1/why-custom-millwork-is-one-of-the-biggest-investments-you-can-make-in-a-luxury-home", destination: "/blog/why-custom-millwork-is-a-top-luxury-home-investment", permanent: true },
      { source: "/blog-1/oscaroscarmikolscom", destination: "/blog/social-media-marketing-for-realtors-builders-designers-and-restaurants", permanent: true },
      { source: "/blog-1/the-complete-guide-to-real-estate-photography-for-realtors", destination: "/blog/complete-guide-to-real-estate-photography-for-realtors", permanent: true },
      { source: "/blog-1/why-interior-designers-need-professional-photography", destination: "/blog/why-interior-designers-need-professional-photography", permanent: true },
      { source: "/blog-1/hospitality-photography-for-hotels-and-resorts", destination: "/blog/why-hotels-need-professional-photography-to-increase-bookings", permanent: true },
      { source: "/blog-1", destination: "/blog", permanent: true },
      { source: "/blog-1/:slug", destination: "/blog", permanent: true },
      { source: "/marketing", destination: "/services/social-media-management", permanent: true },
      { source: "/faqs", destination: "/faq", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
      { source: "/videos", destination: "/services/video-production", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/portfolio/interiors", destination: "/portfolio/interior-design", permanent: true },
      { source: "/cart", destination: "/book", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // Imagery for the posts migrated off Squarespace. These images still
        // live on Squarespace's CDN — see docs/blog-image-migration.md. They
        // must move to B2 before the Squarespace subscription is cancelled.
        protocol: "https",
        hostname: "images.squarespace-cdn.com",
      },
      {
        protocol: "https",
        hostname: "static1.squarespace.com",
      },
      {
        // YouTube thumbnails for the video library.
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
      {
        protocol: "https",
        hostname: "f005.backblazeb2.com",
        pathname: "/file/om-media-site-assets/**",
      },
    ],
  },
};

export default nextConfig;
