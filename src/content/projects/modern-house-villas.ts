import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-house-villas";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-house-villas/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-house-villas.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-house-villas",
  title: "A Modern Bayside House — Villas",
  description:
    "Architectural photography of a modern bayside house in Villas, NJ, designed by OSK Architecture and built by D.L. Miner Construction, with timber ceilings, a glass stair and decks over the water, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-13",
      source: { system: "hdphotohub", siteId: 1664082 },
    },
    {
      id: "s1537249",
      label: "June 2024",
      date: "2024-06-10",
      source: { system: "hdphotohub", siteId: 1537249 },
    },
  ],

  locality: "Villas, NJ",

  industries: ["commercial", "architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
    {
      name: "Paul Kiss",
      role: "Architect",
      company: "OSK Architecture",
    },
  ],

  intro: [
    "OM Media photographed this Villas house in June and August 2024.",
    "The photos show its crisp modern exterior, a floating glass-railed stair, an open living room with timber ceilings and a hanging fireplace, a mint-green kitchen with herringbone wood, and decks with sweeping bay views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern two-story house with dark siding and a landscaped yard"),
    image("main", "02-photo-02.jpg", "Black-framed glass entry door with stairs"),
    image("main", "03-photo-03.jpg", "Floating staircase with glass and metal railings"),
    image("main", "04-photo-04.jpg", "Stair landing with a glass railing and pendant light"),
    image("main", "05-photo-05.jpg", "Open living room with a timber ceiling and hanging fireplace"),
    image("main", "06-photo-06.jpg", "Living room with a wall of windows and a timber ceiling"),
    image("main", "07-photo-07.jpg", "Living area opening to a deck through glass doors"),
    image("main", "08-photo-08.jpg", "Deck dining area with views of the bay"),
    image("s1537249", "01-photo-01.jpg", "Aerial view over the neighborhood toward the water"),
    image("s1537249", "02-photo-02.jpg", "Glass door leading to a bathroom"),
    image("s1537249", "03-photo-03.jpg", "Stairwell with a pendant light and timber details"),
    image("s1537249", "04-photo-04.jpg", "Sitting area with large windows and a wood ceiling"),
    image("s1537249", "05-photo-05.jpg", "Kitchen with mint-green cabinets and a herringbone wood wall"),
    image("s1537249", "06-photo-06.jpg", "Covered deck with dining seating and a bay view"),
    image("s1537249", "07-photo-07.jpg", "Upper deck with seating looking out to the water"),
    image("s1537249", "08-photo-08.jpg", "Exterior of the house among dune grasses and trees"),
  ],
};
