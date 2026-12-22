import { GOLF_SERVICE_AREAS, HOSPITALITY_SERVICE_AREAS } from "@/content/localSeo";

// Per-category content for the shared industry page template
// (src/components/IndustryPage.tsx), keyed by the same slugs as
// portfolioImages.ts. Rendered at /portfolio/[slug], or at the category's
// landing URL (/hospitality, /golf) — see LANDING_PAGE_HREFS in industries.ts.
//
// Every category needs intro + meta. `featured` and `page` are optional and
// independent, so copy can be added one category at a time:
// - No `page`: renders as a plain gallery page (hero, gallery, nothing else).
// - With `page`: hero, gallery, then the copy sections, then the CTA.
//
// Sections are deliberately all per-category data — the template adds no
// shared boilerplate section. If something would read the same on every
// page, leave it out rather than repeating it.

export type IndustrySection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  /** Optional text link under the section, e.g. to the matching service page. */
  link?: { href: string; label: string };
};

// A single embedded video on a category page, rendered as a click-to-play
// facade below the gallery. `uploadDate` is an ISO date — Google treats it as
// required for video rich results, so fill it from the YouTube listing rather
// than leaving it out.
export type CategoryVideo = {
  youTubeId: string;
  title: string;
  heading?: string;
  caption?: string;
  uploadDate?: string;
  // ISO 8601, e.g. "PT2M".
  duration?: string;
  description?: string;
};

export type IndustryPageContent = {
  // <h1>. Pages without `page` use the category name instead.
  heading: string;
  sections: IndustrySection[];
  cta: { title: string; description?: string };
  // LocalBusiness JSON-LD. areaServed defaults to the local Bucks County /
  // Philadelphia areas when omitted.
  schema: { serviceName: string; areaServed?: readonly string[] };
};

export type PortfolioCategoryContent = {
  /**
   * Optional brand line shown above the <h1>. Separate from `heading` on
   * purpose: the h1 carries the search terms and must keep doing so, so a
   * brand line sits beside it rather than replacing it.
   */
  kicker?: string;
  // <h1> for a plain gallery page (one with no `page` block). Without it the
  // heading falls back to the bare category name — "FOOD AND BEV" — which
  // spends the page's strongest on-page signal on a label nobody searches
  // for, while the title tag targets "Food & Beverage Photography". Pages
  // with a `page` block use page.heading instead. Rendered uppercase by CSS,
  // so write it in sentence case.
  heading?: string;
  // Lead paragraph under the <h1>.
  intro: string;
  metaTitle: string;
  metaDescription: string;
  // Filenames (last path segment, exact case, e.g. "architecture-07.jpg")
  // of the 8–12 images shown in the horizontal strip, in display order. The
  // full set stays reachable via "View all". Omit to show every image in the
  // strip. An unknown filename fails the build.
  featured?: string[];
  // Optional embedded video, shown under the gallery.
  video?: CategoryVideo;
  page?: IndustryPageContent;
};

export const portfolioCategoryContent: Record<string, PortfolioCategoryContent> = {
  "real-estate": {
    kicker: "Welcome home",
    heading: "Real Estate Photography",
    intro:
      "Listing photography for agents, builders, and developers across Pennsylvania, New Jersey, and Delaware. Interiors, exteriors, twilight, and aerial coverage — the full set a listing needs, delivered fast enough to hit your launch date.",
    metaTitle: "Real Estate Photography in Bucks County & Philadelphia | OM Media",
    metaDescription:
      "Listing photography for agents, builders, and developers across Pennsylvania, New Jersey, and Delaware.",
  },
  "interior-design": {
    heading: "Interior Design Photography",
    // Spans five projects, so the strip alternates between them and between
    // light and dark rooms — a run of six white kitchens reads as one job.
    featured: [
      "outside-interiors-kitchen-2.jpg",
      "waverly-penthouse.jpg",
      "kate-lee-lounge-1.jpg",
      "outside-interiors-living-room-2.jpg",
      "summerhouse-living-room.jpg",
      "outside-interiors-powder-room.jpg",
      "waverly-kitchen.jpg",
      "summerhouse-powder-room.jpg",
      "outside-interiors-kids-kitchen.jpg",
      "color-lifestyle.jpg",
      "waverly-primary-bath.jpg",
      "outside-interiors-bunks.jpg",
    ],
    intro:
      "Portfolio photography for interior designers who need their finished work documented properly. Detail shots, full room compositions, and styled vignettes that hold up in print and on a design firm's website.",
    metaTitle: "Interior Design Photography in Bucks County, PA | OM Media",
    metaDescription:
      "Portfolio photography for interior designers who need their finished work documented properly.",
  },
  architecture: {
    heading: "Architectural Photography",
    intro:
      "Architectural photography for firms across the Philadelphia region and beyond. Exteriors, interiors, and aerial context that shows how a building sits in its site — the images architects use for awards submissions, press, and their own portfolios.",
    metaTitle: "Architectural Photography in Bucks County, PA | OM Media",
    metaDescription:
      "Architectural photography for firms across the Philadelphia region and beyond. Exteriors, interiors, and aerial context.",
  },
  commercial: {
    heading: "Commercial Photography & Video",
    intro:
      "Commercial photography and video for businesses across Bucks County and Philadelphia. Team, workspace, product, and client-facing imagery for companies that need their marketing to look like the work they do.",
    metaTitle: "Commercial Photography in Bucks County, PA | OM Media",
    metaDescription:
      "Commercial photography and video for businesses across Bucks County and Philadelphia.",
  },
  hospitality: {
    intro:
      "Photography and video that makes people want to stay, dine, and come back.",
    // Portfolio-flavoured title: /services/hospitality-photography is the
    // offer page and owns "hospitality photography" as a search phrase.
    metaTitle: "Hospitality Portfolio — Hotels, Resorts & Restaurants | OM Media",
    metaDescription:
      "Photography and video production for hotel groups, boutique properties, resorts, and restaurants — OM Media works with hospitality brands worldwide.",
    // [PLACEHOLDER] Provisional pick (every 4th image) so the strip isn't all
    // 44 — replace with the final 8–12 selection.
    featured: [
      "DJI_20240422115219_0003_D.jpg",
      "DJI_20240817074811_0334_D-2.jpg",
      "DSC00979.jpg",
      "DSC01447.jpg",
      "DSC01645.jpg",
      "DSC02444.jpg",
      "DSC02823.jpg",
      "conf 5.jpg",
      "costa-rica-4.JPEG",
      "hilton-tempo-bar.jpg",
      "mason-cottage-lobby.jpg",
    ],
    page: {
      heading: "Hospitality Production for Hotels, Resorts & Restaurants",
      sections: [
        {
          paragraphs: [
            "Guests choose where to stay and where to eat long before they arrive. OM Media produces the imagery and video that makes them choose your property.",
            "We work with hotel groups, boutique properties, resorts, and restaurants — including Tempo by Hilton in Louisville, the Residence Inn by Marriott at New Roc City, Hyatt Centric Times Square, The Pridwin in the Hamptons, and Peddler's Village.",
          ],
          link: {
            href: "/services/hospitality-photography",
            label: "How our hospitality photography and video service works",
          },
        },
        {
          heading: "Capture the Experience",
          paragraphs: [
            "Our hospitality work goes beyond rooms and plates. We tell the story of the property: the atmosphere, the amenities, the service, the reason someone books you instead of the place down the road. Luxury suites and rooftop lounges, chef-crafted plates, full bar scenes, and the moments in between that make a property feel like somewhere worth being.",
          ],
        },
        {
          heading: "What We Produce",
          list: [
            "Guest room and suite photography",
            "Food and beverage photography, styled and shot on site",
            "Lifestyle and event coverage",
            "Video and social reels for Instagram and TikTok",
            "Full brand campaigns and multi-day productions",
          ],
        },
        {
          heading: "Built for Scale",
          paragraphs: [
            "Larger properties need more than a photographer with a camera. We scout locations, build shot lists with your marketing team, and bring a full crew when the project calls for it. Multi-day productions, coordinated across departments, delivered on an agreed timeline.",
          ],
        },
        {
          heading: "Where We Work",
          paragraphs: [
            "Headquartered in Doylestown, Pennsylvania. We work throughout the East Coast and travel for projects worldwide, including productions in Costa Rica.",
          ],
        },
      ],
      cta: {
        title: "Have a property in mind?",
        description:
          "Tell us about your hotel, resort, or restaurant and what you're looking to create.",
      },
      schema: {
        serviceName: "Hospitality Production",
        areaServed: HOSPITALITY_SERVICE_AREAS,
      },
    },
  },
  "golf-courses": {
    intro:
      "Course, clubhouse, and membership marketing for private clubs and resorts — the aerials that sell the golf, and the dining rooms, pro shops, and simulator bays that sell everything around it.",
    // Leads with the aerials that sell a course, then works in the clubhouse,
    // the amenities, and members actually using them — the things a
    // prospective member is deciding on alongside the golf.
    featured: [
      "lookaway-hole-18.jpg",
      "rehoboth-hole-19.jpg",
      "doylestown-clubhouse.jpg",
      "fairmount-clubhouse.jpg",
      "lookaway-hole-12.jpg",
      "doylestown-bar.jpg",
      "rehoboth-clubhouse.jpg",
      "lookaway-hole-17.jpg",
      "doylestown-golf-simulator.jpg",
      "fairmount-patio-twilight.jpg",
      "rehoboth-pro-shop.jpg",
      "doylestown-couple-drinks.jpg",
    ],
    metaTitle: "Golf Course Photography & Video | OM Media",
    metaDescription:
      "Course, clubhouse, and membership marketing photography and video for private clubs and resorts — OM Media works with golf properties across the region and nationally.",
    page: {
      heading: "Golf Course Photography & Video",
      sections: [
        {
          paragraphs: [
            "Golf is as much about scenery as it is about sport. OM Media captures the beauty, the challenge, and the lifestyle that makes a club worth joining.",
            "We work with private clubs and resort courses including Look Away Golf Club, Doylestown Country Club, Fairmount Country Club, and Rehoboth Beach Country Club.",
          ],
        },
        {
          heading: "What We Produce",
          list: [
            "Hole-by-hole drone flyovers and course aerials",
            "Clubhouse, dining room, and pro shop photography",
            "Indoor simulator and practice facility coverage",
            "Racquet, pool, and pickleball amenity photography",
            "Lifestyle imagery of members and events",
            "Tournament coverage",
            "Membership and recruitment marketing videos",
          ],
        },
        {
          heading: "Why It Matters",
          paragraphs: [
            "Professional imagery attracts new members, supports tournament promotion, and elevates how a club presents itself against the course down the road. Prospective members decide from photographs long before they schedule a tour.",
            "And they are rarely deciding on the golf alone. A family weighs the dining room, the pro shop, the simulator bays in January, and whether the patio looks like somewhere they would spend a Friday evening. We shoot those the way we shoot the course, because they carry the same weight in the decision.",
          ],
        },
        {
          heading: "Where We Work",
          paragraphs: [
            "Headquartered in Doylestown, Pennsylvania. Regular work from Bucks County to the New Jersey and Delaware shore, and travel for projects nationally.",
          ],
          link: {
            href: "/services/golf-course-photography",
            label: "See our golf course and country club packages",
          },
        },
      ],
      cta: {
        title: "Have a course in mind?",
        description:
          "Tell us about your club or resort and what you're looking to create.",
      },
      schema: {
        serviceName: "Golf Course Photography & Video",
        areaServed: GOLF_SERVICE_AREAS,
      },
    },
  },
  "food-and-bev": {
    heading: "Food & Beverage Photography",
    intro:
      "Food and beverage photography and video for restaurants, bars, hotels, and drinks brands. Plated dishes shot on the pass while they still look the way the kitchen sent them out, cocktails and pours in the room they're actually served in, and the work behind both — built for menus, delivery platforms, and the feed.",
    metaTitle: "Food & Beverage Photography in Bucks County, PA | OM Media",
    metaDescription:
      "Food and beverage photography and video for restaurants, bars, hotels, and drinks brands across Bucks County, Philadelphia, and the surrounding region.",
    // Opens on people and a drink rather than four plates in a row, then
    // alternates protein / pasta / bar so the strip doesn't read as one shoot.
    featured: [
      "food-and-bev-02.jpg",
      "food-and-bev-15.jpg",
      "food-and-bev-01.jpg",
      "food-and-bev-08.jpg",
      "food-and-bev-05.jpg",
      "food-and-bev-13.jpg",
      "food-and-bev-10.jpg",
      "food-and-bev-09.jpg",
      "food-and-bev-11.jpg",
      "food-and-bev-04.jpg",
      "food-and-bev-14.jpg",
      "food-and-bev-06.jpg",
    ],
    video: {
      youTubeId: "_tZ3G3ru2mE",
      title:
        "Warwick Farm Bourbon Release 2025 | Single Barrel & Small Batch Bourbon + Rye | OM Media",
      heading: "On Film",
      uploadDate: "2025-11-15",
      duration: "PT2M",
      caption:
        "Warwick Farm Brewing's 2025 release — four new expressions of single barrel and small batch bourbon and rye. Filmed and produced by OM Media.",
      description:
        "Release film for Warwick Farm Brewing's 2025 bourbon and rye: Single Barrel Rye, Single Barrel Bourbon, Small Batch Bourbon, and Small Batch Rye. Filmed and produced by OM Media.",
    },
  },
  lifestyle: {
    heading: "Lifestyle & Brand Photography",
    intro:
      "Brand and lifestyle photography for businesses that need real images of real people. Shot on location, styled to your brand, built for social, web, and advertising.",
    metaTitle: "Lifestyle Photography in Bucks County, PA | OM Media",
    metaDescription:
      "Brand and lifestyle photography for businesses that need real images of real people.",
  },
  "communities-multi-family": {
    heading: "Multifamily & Community Photography",
    intro:
      "Photography, video and drone coverage for apartment communities, townhome developments, new-home communities and mixed-use buildings — for developers, builders and property managers who need units leased and homes sold.",
    metaTitle: "Multifamily & New Community Photography for Developers & Builders | OM Media",
    metaDescription:
      "Apartment, townhome and new-home community photography, video and drone for developers and builders — trusted by Toll Brothers, Ryan Homes, NV Homes and Larken Associates. Based in Bucks County, PA.",
    page: {
      heading: "Multifamily & Community Photography",
      sections: [
        {
          paragraphs: [
            "Renters and buyers tour a community online long before they book a visit. The amenity deck, the clubhouse at night, the model kitchen and the view from above are what fill the calendar for the leasing office and the sales centre.",
            "OM Media photographs communities for developers and production builders including Toll Brothers, Ryan Homes, NV Homes, Larken Associates, AVE Communities and Gabby Fattori Communities — from a single model unit to a whole development, and from the first framing to lease-up.",
          ],
        },
        {
          heading: "What We Produce",
          list: [
            "Twilight and drone aerials of the whole community",
            "Clubhouse, pool, fitness and co-working amenity photography",
            "Model homes and model apartment interiors",
            "Streetscapes, townhome rows and site plans from the air",
            "Construction progress from groundbreaking to grand opening",
            "Leasing and sales-centre brand shoots with the team on site",
            "Community films and short-form video for listings and social",
            "Retail, office and mixed-use buildings within the development",
          ],
        },
        {
          heading: "Built for Leasing and Sales Teams",
          paragraphs: [
            "Every community set is planned around how it will be used: the hero aerial for the website, square crops for listing sites, amenity frames for the leasing deck and short clips for social. One visit covers what marketing, leasing and sales each need.",
            "Large developers come back phase after phase, so we keep the look consistent across buildings and years — the same angles, the same light, the same standard — and the whole portfolio reads as one brand.",
          ],
        },
        {
          heading: "Where We Work",
          paragraphs: [
            "Headquartered in Doylestown, Pennsylvania, with communities photographed across Pennsylvania and New Jersey — Bucks, Montgomery, Chester and Berks counties and the Lehigh Valley, and Hunterdon, Somerset, Warren, Burlington, Camden and Gloucester counties — with travel for developers nationally.",
          ],
          link: {
            href: "/services/builders-and-developers",
            label: "Photography and film for builders and developers",
          },
        },
      ],
      cta: {
        title: "Opening a community or a new phase?",
        description:
          "Tell us about the development, the timeline and what leasing and sales need. We'll put a plan together.",
      },
      schema: {
        serviceName: "Multifamily & Community Photography",
        areaServed: ["Pennsylvania", "New Jersey", "Bucks County", "Philadelphia", "United States"],
      },
    },
  },
  events: {
    heading: "Event Photography",
    intro:
      "Conferences, launches, fundraisers and private celebrations across Bucks County, Philadelphia and the surrounding region. Coverage that follows the day as it happens — the room, the speakers, the people in it — delivered fast enough to be useful while the event is still news.",
    metaTitle: "Event Photography in Bucks County, PA | OM Media",
    metaDescription:
      "Conference, launch and celebration photography across Bucks County, Philadelphia and the surrounding region.",
  },
  headshots: {
    heading: "Headshot Photography",
    intro:
      "Executive and team headshots for businesses across Bucks County, Philadelphia, and the surrounding region. Environmental portraits shot on location at your office, plus studio sessions when you need a clean backdrop. Consistent lighting and treatment across a full team, so everyone's photo looks like it belongs to the same company.",
    metaTitle: "Headshot Photography in Bucks County, PA | OM Media",
    metaDescription:
      "Executive and team headshots for businesses across Bucks County, Philadelphia, and the surrounding region.",
  },
};
