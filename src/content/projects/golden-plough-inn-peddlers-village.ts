import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/golden-plough-inn-peddlers-village";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/golden-plough-inn-peddlers-village/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/golden-plough-inn-peddlers-village.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "golden-plough-inn-peddlers-village",
  title: "Guest Rooms — Peddler's Village",
  description:
    "Hospitality photography of guest rooms at the inn at Peddler's Village in New Hope, PA, with beamed ceilings, canopy beds, soaking tubs and fireside sitting areas, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-28",
      source: { system: "hdphotohub", siteId: 1754878 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["hospitality"],
  services: ["Hotel photography", "Interior photography"],

  credits: [
    {
      name: "Peddler's Village",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed guest rooms at the inn at Peddler's Village in October 2024.",
    "The photos show beamed ceilings, four-poster canopy beds, freestanding soaking tubs dressed with rose petals, a fireside lounge and an elegant dining room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Guest room with a beamed ceiling, white bedding and a sitting area"),
    image("main", "02-photo-02.jpg", "Guest room with a dark four-poster canopy bed"),
    image("main", "03-photo-03.jpg", "Bathroom with a soaking tub and rose petals on the floor"),
    image("main", "04-photo-04.jpg", "Close-up of a filled tub scattered with red rose petals"),
    image("main", "05-photo-05.jpg", "Freestanding soaking tub with rose petals"),
    image("main", "06-photo-06.jpg", "Soaking tub with a floor-mounted faucet and rose petals"),
    image("main", "07-photo-07.jpg", "Lounge with a fireplace, wood paneling and upholstered seating"),
    image("main", "08-photo-08.jpg", "Dining room set with white tablecloths and chairs"),
  ],
};
