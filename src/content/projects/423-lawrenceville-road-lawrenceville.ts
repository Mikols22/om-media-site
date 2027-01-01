import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/423-lawrenceville-road-lawrenceville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/423-lawrenceville-road-lawrenceville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/423-lawrenceville-road-lawrenceville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "423-lawrenceville-road-lawrenceville",
  title: "423 Lawrenceville Road, Lawrenceville",
  description:
    "Real estate photography of 423 Lawrenceville Road, a brick condo with an open kitchen and ground-floor patio in Lawrenceville, NJ, listed by Martin Millner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-28",
      source: { system: "hdphotohub", siteId: 256851 },
    },
  ],

  address: "423 Lawrenceville Road, Lawrenceville, NJ",
  locality: "Lawrenceville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 423 Lawrenceville Road in Lawrenceville in April 2021.",
    "Brick buildings around a landscaped courtyard, a kitchen with wood cabinets and a chandelier, an open living space and a private patio stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick condo buildings with exterior stairs"),
    image("main", "02-photo-02.jpg", "Hallway with a wood door and closet"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, black appliances and a chandelier"),
    image("main", "04-photo-04.jpg", "Open living space with light wood floors"),
    image("main", "05-photo-05.jpg", "Living room with a sliding door to the patio"),
    image("main", "06-photo-06.jpg", "White tiled shower"),
    image("main", "07-photo-07.jpg", "Side of the brick building with a garden path"),
    image("main", "08-photo-08.jpg", "Covered patio beneath a wood deck"),
  ],
};
