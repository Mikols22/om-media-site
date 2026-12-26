import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/waterfront-sunroom-house-avalon-osk";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/waterfront-sunroom-house-avalon-osk/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/waterfront-sunroom-house-avalon-osk.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "waterfront-sunroom-house-avalon-osk",
  title: "A Waterfront Sunroom House — Avalon",
  description:
    "Architectural photography of a waterfront house in Avalon, NJ, designed by OSK Architecture, with a timber-ceilinged sunroom and lagoon views, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-25",
      source: { system: "hdphotohub", siteId: 846602 },
    },
    {
      id: "s799775",
      label: "November 2022",
      date: "2022-11-18",
      source: { system: "hdphotohub", siteId: 799775 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Paul Kiss",
      role: "Architect",
      company: "OSK Architecture",
    },
  ],

  intro: [
    "OM Media photographed this Avalon house for OSK Architecture in November 2022 and January 2023.",
    "Navy cabinetry, a white kitchen, a sunroom with a timber ceiling and wide views over the lagoon and pool define the design.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with navy cabinetry and framed art"),
    image("main", "02-photo-02.jpg", "White kitchen with navy stools at a long island"),
    image("main", "03-photo-03.jpg", "Kitchen range with navy tile and white cabinets"),
    image("main", "04-photo-04.jpg", "Kitchen island with navy chairs and a pendant"),
    image("main", "05-photo-05.jpg", "Navy built-ins with open shelving"),
    image("s799775", "01-photo-01.jpg", "Sunroom with a timber ceiling and lounge seating"),
    image("s799775", "02-photo-02.jpg", "Dining room with windows facing the water"),
    image("s799775", "03-photo-03.jpg", "Rear of the house with a balcony and lawn"),
    image("s799775", "04-photo-04.jpg", "Deck with bar seating overlooking the pool and lagoon"),
    image("s799775", "05-photo-05.jpg", "Overhead view of a stair with a timber ceiling"),
    image("s799775", "06-photo-06.jpg", "Aerial view of the house, pool and lagoon"),
    image("s799775", "07-photo-07.jpg", "Sunroom framing a wide lagoon view"),
    image("s799775", "08-photo-08.jpg", "Living room with a timber ceiling and water views"),
  ],
};
