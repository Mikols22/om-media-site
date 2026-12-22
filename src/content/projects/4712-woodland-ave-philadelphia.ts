import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4712-woodland-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4712-woodland-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4712-woodland-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4712-woodland-ave-philadelphia",
  title: "4712 Woodland Ave, Philadelphia",
  description:
    "Real estate photography of 4712 Woodland Ave, a brick building in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-14",
      source: { system: "hdphotohub", siteId: 1543328 },
    },
  ],

  address: "4712 Woodland Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4712 Woodland Ave in June 2024.",
    "The photos show the brick façade, a bright open living area with wood floors, a loft-style sleeping area, a kitchen with wood cabinets and refreshed bathrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick building façade with a railing and steps"),
    image("main", "02-photo-02.jpg", "Bathroom with a white toilet and dark shower curtain"),
    image("main", "03-photo-03.jpg", "Open living area with a dining table and wood floors"),
    image("main", "04-photo-04.jpg", "Room with a loft bed and colorful rug"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and a tile floor"),
    image("main", "06-photo-06.jpg", "Room with a green curtain and wood floors"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and storage shelf"),
    image("main", "08-photo-08.jpg", "Side view of the brick building"),
  ],
};
