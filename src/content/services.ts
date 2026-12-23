// Service-line data shared between the /services overview and each
// standalone /services/[slug] page.
export type ServiceLine = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
};

export const serviceLines: ServiceLine[] = [
  {
    // The largest service line by volume — 78 of the projects in
    // content/projects are type "Real Estate" — and until Dec 2026 it had no
    // page at all, while five smaller lines did. Added first in the list
    // deliberately: it is the work, and it is what the local search traffic
    // is looking for.
    slug: "real-estate-photography",
    name: "Real Estate Photography",
    tagline: "Listing photography that makes the property impossible to scroll past.",
    summary:
      "Real estate photography and video for agents, brokerages and builders across Bucks County, Doylestown and the Philadelphia region.",
  },
  {
    // A 2027 priority. The offer page; /hospitality is the portfolio.
    slug: "hospitality-photography",
    name: "Hospitality",
    tagline: "Photography, film and social content that fills rooms, tables and tee sheets.",
    summary:
      "Hospitality photography, video and social media content for hotels, resorts, restaurants, inns and private clubs — Bucks County, New York and worldwide.",
  },
  {
    // Dec 2026. Large-scale developers and production builders (Larken, Ryan
    // Homes, NV Homes) — the page Oscar sends to developer leads.
    // /multifamily stays the community portfolio. Luxury custom builders have
    // their own page below; keep the two audiences apart.
    slug: "developers",
    name: "Developers",
    tagline: "Community aerials, model homes, amenities and lifestyle films that sell communities before they're finished.",
    summary:
      "Photography, drone and film for real estate developers and production home builders — new communities, model homes, amenities, multifamily and mixed-use, for Ryan Homes, NV Homes and Larken Associates across Pennsylvania and New Jersey.",
  },
  {
    // Dec 2026. Luxury custom home builders (Zaveta, Fairhaven, Worthington &
    // Shagen, McLaughlin) — the companion to /services/developers.
    slug: "custom-home-builders",
    name: "Custom Home Builders",
    tagline: "Finished estates, craftsmanship details and the build behind them, photographed and filmed.",
    summary:
      "Photography, drone and film for luxury custom home builders — finished homes, interiors and details, construction progress, testimonial films and social media, for Zaveta Custom Homes, Fairhaven Custom Homes, Worthington & Shagen and McLaughlin Construction.",
  },

  {
    // Dec 2026: the old Squarespace site had a golf page with packages and a
    // course film; this is its replacement. The offer page — /golf stays the
    // portfolio, and they link to each other. Packages show deliverables but
    // never prices: every club is quoted after a discovery call.
    slug: "golf-course-photography",
    name: "Golf Courses & Country Clubs",
    tagline: "Course aerials, clubhouse photography and membership films for private clubs and resorts.",
    summary:
      "Golf course and country club photography, drone flyovers and video — hole-by-hole aerials, clubhouse and amenity photography, member lifestyle and tournament content, offered as Spotlight, Showcase and Full Club packages.",
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    tagline: "Consistent, on-brand content that keeps your audience engaged.",
    summary:
      "Full-service social media management for Bucks County and Philadelphia-area businesses — content calendars, posting, and community engagement.",
  },
  {
    slug: "content-creation",
    name: "Content Creation",
    tagline: "Photo and video content built for how people actually scroll.",
    summary:
      "On-location content creation for brands, restaurants, and service businesses across Bucks County and Philadelphia.",
  },
  {
    slug: "branding-shoots",
    name: "Branding Shoots",
    tagline: "Executive portraits and brand photography that command attention.",
    summary:
      "Personal and corporate branding shoots for founders, executives, and teams throughout the Philadelphia region.",
  },
  {
    slug: "podcast-production",
    name: "The OM hOMe Show",
    tagline: "A one-on-one podcast for the people building, designing, and selling the spaces around us.",
    summary:
      "A podcast produced by OM Media and recorded in our Doylestown studio, featuring builders, designers, realtors, and hospitality leaders.",
  },
  {
    slug: "video-production",
    name: "Video Production",
    tagline: "Cinematic video production for brands that want to be seen.",
    summary:
      "End-to-end video production, from concept to final cut, for businesses across the Philadelphia and Bucks County area.",
  },
];
