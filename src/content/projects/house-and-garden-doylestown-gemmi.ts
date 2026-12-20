import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/house-and-garden-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/house-and-garden-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/house-and-garden-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "house-and-garden-doylestown-gemmi",
  title: "A House and Garden — Doylestown",
  description:
    "Photography of a renovated home and garden in Doylestown, PA by Gemmi Construction — a lit deck, pool, garage showroom and modern kitchen.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-28",
      source: { system: "hdphotohub", siteId: 2417736 },
    },
    {
      id: "s1526305",
      label: "June 2024",
      date: "2024-06-07",
      source: { system: "hdphotohub", siteId: 1526305 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Gemmi Construction project in 2024 and 2025.",
    "A multi-level lit deck, a lagoon-style pool, a car showroom garage with a classic Corvette and crisp white interiors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home and deck glowing at dusk"),
    image("main", "02-photo-02.jpg", "Deck planter with built-in lighting"),
    image("main", "03-photo-03.jpg", "Deck detail with a hose reel"),
    image("main", "04-photo-04.jpg", "Multi-level deck with lighting"),
    image("main", "05-photo-05.jpg", "Deck dining under an umbrella"),
    image("main", "06-photo-06.jpg", "Pool and pavilion under tall trees"),
    image("main", "07-photo-07.jpg", "Garden and house at dusk"),
    image("main", "08-photo-08.jpg", "Pool lit at night"),
    image("s1526305", "01-photo-01.jpg", "Classic Corvette on a garage lift"),
    image("s1526305", "02-photo-02.jpg", "Garage showroom with a vintage Corvette"),
    image("s1526305", "03-photo-03.jpg", "Laundry room with white cabinets"),
    image("s1526305", "04-photo-04.jpg", "Kitchen with a window"),
    image("s1526305", "05-photo-05.jpg", "Coffee station in the pantry"),
    image("s1526305", "06-photo-06.jpg", "Coffee machine detail"),
    image("s1526305", "07-photo-07.jpg", "Bath with a skylight and tub"),
    image("s1526305", "08-photo-08.jpg", "Bath vanity with a mirror"),
  ],
};
