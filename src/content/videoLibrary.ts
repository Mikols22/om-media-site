// The OM Media video library, carried over from the Squarespace site.
// Source of truth for the raw export is docs/videos-export.tsv.
// YouTube only — the Vimeo-hosted videos were dropped when that account closed.

export type LibraryVideo = {
  /** YouTube video id. */
  id: string;
  title: string;
  categories: string[];
};

export const VIDEO_CATEGORIES = [
  "Real Estate",
  "Interior Designers",
  "Builders",
  "Hospitality",
  "Restaurants",
  "Golf Courses",
  "Developers & Communities",
  "Events",
  "Business Promos",
  "Reels",
  "The OM hOMe Show"
] as const;

export const videoLibrary: LibraryVideo[] = [
  {
    "id": "DNoVyL5Hchc",
    "title": "Montgomery County Home Remodel | Gemmi Construction x Bare Root Design Studio",
    "categories": [
      "Interior Designers",
      "Builders"
    ]
  },
  {
    "id": "zAiDvd5NIFs",
    "title": "Luxury Riverfront Condo Tour | New Hope, PA | Black-Eyed Susans Interior Design",
    "categories": [
      "Interior Designers"
    ]
  },
  {
    "id": "Lcr6V1CjryI",
    "title": "Meet Jen, Interior Architect | Lauren Grosso Designs",
    "categories": [
      "Interior Designers",
      "Business Promos",
      "Reels"
    ]
  },
  {
    "id": "Mukcy-6qhWg",
    "title": "A Day in the Life of an Interior Designer | Lauren Grosso Designs",
    "categories": [
      "Interior Designers",
      "Business Promos",
      "Reels"
    ]
  },
  {
    "id": "_tZ3G3ru2mE",
    "title": "Warwick Farm Bourbon Release 2025 | Single Barrel & Small Batch Bourbon + Rye",
    "categories": [
      "Hospitality",
      "Business Promos",
      "Restaurants"
    ]
  },
  {
    "id": "4OwVjUuv5yw",
    "title": "Larken Associates - Community Living Portfolio",
    "categories": [
      "Developers & Communities"
    ]
  },
  {
    "id": "1EiYZr2ADbU",
    "title": "Stone Harbor Lakes Twins and Towns - NV Homes",
    "categories": [
      "Developers & Communities"
    ]
  },
  {
    "id": "JMA6wk5gG_I",
    "title": "Shopping Center Drone Tour | Tilghman Square Shopping Center | Larken Associates",
    "categories": [
      "Developers & Communities"
    ]
  },
  {
    "id": "bi9sXzKkQPc",
    "title": "Commercial Warehouse Drone Tour | 115 River Rd | Larken Associates",
    "categories": [
      "Developers & Communities"
    ]
  },
  {
    "id": "3o6cHdvtDT0",
    "title": "Meet Brad Thomas | Bronwealth Financial & Tax",
    "categories": [
      "Business Promos",
      "Reels"
    ]
  },
  {
    "id": "29-vUA8CttE",
    "title": "Margate, NJ Shore Home Tour | 110 S Osborne Ave",
    "categories": [
      "Reels",
      "Real Estate"
    ]
  },
  {
    "id": "ZP-UQA9FV3g",
    "title": "$2.5M New Hope Estate with a Resort-Style Pool | 5 Glen Eagles Dr",
    "categories": [
      "Reels",
      "Real Estate"
    ]
  },
  {
    "id": "80_srl-pDjU",
    "title": "$4.995M New Hope Estate on 30 Acres | Paxson Hill Farm | Nick Esser - Addison Wolfe",
    "categories": [
      "Reels",
      "Real Estate"
    ]
  },
  {
    "id": "-LrOAz_aZRY",
    "title": "Custom Golf Simulator Basement | Gemmi Construction | Doylestown, PA",
    "categories": [
      "Builders",
      "Reels"
    ]
  },
  {
    "id": "dxIHnXjI7l8",
    "title": "Want a Bigger Kitchen? Expand Inside Before You Build Out | Gemmi Construction",
    "categories": [
      "Builders",
      "Reels"
    ]
  },
  {
    "id": "jnHHSUtGyHA",
    "title": "A Collected Colonial Farmhouse Tour | Bare Root Designs",
    "categories": [
      "Interior Designers"
    ]
  },
  {
    "id": "1DIrcJxS430",
    "title": "Homeowners Share Their Lower Level Remodel Experience | Lakeside Custom Homes",
    "categories": [
      "Builders"
    ]
  },
  {
    "id": "LvBewpGRmVg",
    "title": "Noble Grounds | Luxury Estate on 6 Acres | Hunterdon County, NJ",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "84Uq1kHEHoc",
    "title": "21 Merrick Dr, Newtown, PA - Caryn Black B&B Luxury Properties",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "0MgFFK2xok4",
    "title": "$10M Luxury Home Tour | 182 S Main St, New Hope PA | Riverfront Estate",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "r3IgmzSEf_8",
    "title": "About Gormley Furlong Wealth Advisory Group | Janney Wealth Management | Newtown & Yardley PA",
    "categories": [
      "Business Promos"
    ]
  },
  {
    "id": "_QyEZDhTCZs",
    "title": "Luxury Custom Home Fly Through | DJI Avata 2",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "6mk08AQZWr8",
    "title": "Main Line Philadelphia Manor Estate | Lavinia Smerconish",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "xwUpMSibG5U",
    "title": "Inside a $4.15 Million Converted Barn Estate on 89 Acres | Pennsylvania Luxury Home",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "3dNXUP4vErE",
    "title": "Luxury Living on Philadelphia's Main Line",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "4SrbEDiaUoQ",
    "title": "$10 Million Riverfront Modern Home in New Hope, PA | Luxury Home Tour",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "MXvMGZ9oAQY",
    "title": "From Hair Stylist to Interior Designer: Hilary Greenhalgh's Career & Business Journey",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "VMErbIU_m7E",
    "title": "The Future of Exterior Renovations: Custom & Homeowner-Focused Projects",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "mJjvNk_iii0",
    "title": "How AI, SEO & Automation Are Changing Local Businesses with Gummi | OM Show",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "ve8Jd55-L8g",
    "title": "Real Estate Is About More Than Selling Houses | Nick Esser on Relationships & Local Expertise",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "enGNaAa47_g",
    "title": "From Banking to Real Estate: What Dave Marcolla Learned Along the Way | The OM Home Show",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "8PJL3DNyR8k",
    "title": "Why Mauer Power Electric Wins Customer Trust | Ben Mauer on Service & Business",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "MN_xFsrz2aQ",
    "title": "What Every Homeowner Should Know Before Remodeling | Stephen Turbyfill | The OM hOMe Show",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "RmbBoJU5ztk",
    "title": "5828 Stoney Hill Rd | New Hope, PA | Luxury Real Estate Video",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "joykgdD1eeM",
    "title": "Lookaway Golf Club | 25th Anniversary Video",
    "categories": [
      "Golf Courses"
    ]
  },
  {
    "id": "aypMge62OPM",
    "title": "The Pridwin Hotel | The Hamptons NY",
    "categories": [
      "Hospitality"
    ]
  },
  {
    "id": "Ux34tIByT9c",
    "title": "OM Hospitality - Miraval Resorts - Berkshires, MA",
    "categories": [
      "Hospitality"
    ]
  },
  {
    "id": "y5dqMCZbWko",
    "title": "Professional Headshots for Corporate Company",
    "categories": [
      "Reels"
    ]
  },
  {
    "id": "Gp1lTv6GUAY",
    "title": "Avalon NJ New Construction - Summer House Design Group",
    "categories": [
      "Interior Designers"
    ]
  },
  {
    "id": "6OrKEcF2zRU",
    "title": "Scott Siegal | President of Certified Contractors Network",
    "categories": [
      "Events"
    ]
  },
  {
    "id": "mEoF1zYIUNo",
    "title": "Coldwell Banker Hearthside Event 2024",
    "categories": [
      "Events"
    ]
  },
  {
    "id": "OzM-oAMKVqo",
    "title": "Dierks Bentley - Newtown Athletic Club 40th Anniversary",
    "categories": [
      "Events"
    ]
  },
  {
    "id": "S2sDxjU1zOQ",
    "title": "Total Pro Contracting - Theater Room Tour",
    "categories": [
      "Builders"
    ]
  },
  {
    "id": "WX6hUDE8nM8",
    "title": "INSANE House Transformation with James Hardie Siding | Full Exterior Remodel",
    "categories": [
      "Builders"
    ]
  },
  {
    "id": "r7qr_Zt6ZPs",
    "title": "English-Inspired Kitchen Renovation in Yardley, PA | Color & Crown Interior Design",
    "categories": [
      "Interior Designers"
    ]
  },
  {
    "id": "qFCLqkOxQMY",
    "title": "Coldwell Banker - New Brokerage Event",
    "categories": [
      "Events"
    ]
  },
  {
    "id": "m632L8Ivsq4",
    "title": "Coldwell Bank Event - Agent Awards",
    "categories": [
      "Events"
    ]
  },
  {
    "id": "PDMExaks3Ow",
    "title": "Building Luxury Custom Homes in Bucks County | Fairhaven Custom Homes",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "l_qd-UFyMhw",
    "title": "What an ICU Doctor Can Teach Business Owners About Leadership & Pressure - S1 E10",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "POyIEXgOWxI",
    "title": "Never Giving Up On Your Dreams | Contractor Success Story - S1 E9",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "tbdsJwK1Q_k",
    "title": "Coastal Luxury Interior Design | Allison Morgan (Outside Interiors) - S1 E8",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "H1AjkW0u0xk",
    "title": "Timeless Luxury Interior Design | Lauren Grosso - S1 E7",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "KJ2d8jioA6E",
    "title": "Integrity Home Lending - Derek Romanowski - S1 E6",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "oUF_4nwQCT0",
    "title": "What Most Homeowners Get Wrong About Interior Design | Color & Crown - S1 E5",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "HlUdKYQDljQ",
    "title": "The Subscription Handyman Model Explained | Jay Thackray, Hometown Pros - S1 E4",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "f9TCrEFNKGM",
    "title": "Legacy Through Craftsmanship | Joe Trave (Village Handcrafted Cabinetry) - S1 E3",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "25-T-q2QncI",
    "title": "Why Audio & Visual Design Matters in Luxury Homes | James Hathaway (IAVD) - S1 E2",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "PZ72A7LA5us",
    "title": "Luxury Home Building & Custom Construction Insights | Gemmi Construction - S1 E1",
    "categories": [
      "The OM hOMe Show"
    ]
  },
  {
    "id": "I5GfoAP9Ye0",
    "title": "2 Cedar Ln, Erwinna, PA - Evan Walton | Addison Wolfe Real Estate",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "YwnrwXGGveE",
    "title": "275 Brookway Rd, Merion Station, Philadelphia, PA 19066",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "AZys-GRSFeE",
    "title": "Luxury Philadelphia Penthouse - Zach Wheeler's House",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "wCIMcweAjiY",
    "title": "Boyds - Philadelphia's Luxury Fashion Store",
    "categories": [
      "Business Promos"
    ]
  },
  {
    "id": "pnConHfjhcY",
    "title": "Freedom General Contractors - Doylestown, PA - Client Testimonial",
    "categories": [
      "Builders"
    ]
  },
  {
    "id": "ssPuiBVcK_A",
    "title": "26 Wormansville Rd, Pipersville, PA - Lisa Povlow",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "4ZXdBT7yl80",
    "title": "Modern Coastal Luxury Home Tour | Beachside Architecture & Design",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "OMh5osPs_Jo",
    "title": "Roger Valois D'AG'S",
    "categories": [
      "Restaurants",
      "Real Estate"
    ]
  },
  {
    "id": "BA8bv9-1PkY",
    "title": "Dwell Magazine Published Feature - Philadelphia, PA",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "ECFsBDR0nSU",
    "title": "8201 Fenton Rd Glenside, PA 19038",
    "categories": [
      "Real Estate"
    ]
  },
  {
    "id": "L2qCgc_syfs",
    "title": "OM Media 2021 Highlight Reel",
    "categories": [
      "Business Promos"
    ]
  },
  {
    "id": "YrmOVXAHKOM",
    "title": "Luxury Dream Home - NYC Suburbs",
    "categories": [
      "Real Estate"
    ]
  }
];

export function youTubeThumbnail(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}
