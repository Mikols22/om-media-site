import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-weber-ln-mine-hill-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-weber-ln-mine-hill-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-weber-ln-mine-hill-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-weber-ln-mine-hill-township",
  title: "16 Weber Ln, Mine Hill Township",
  description:
    "Real estate photography of 16 Weber Ln, a cosy cottage-style home with a wood-panelled sunroom and a large shaded yard in Mine Hill Township, NJ, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-02",
      source: { system: "hdphotohub", siteId: 1148087 },
    },
  ],

  address: "16 Weber Ln, Mine Hill Township, NJ",
  locality: "Mine Hill Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 16 Weber Ln in October 2023.",
    "The photos show the home among tall trees, a living room with a decorative ceiling medallion, a wood kitchen, a bright bedroom, a wood-panelled sunroom and a backyard with a playhouse.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cottage-style home with a driveway beneath tall trees"),
    image("main", "02-photo-02.jpg", "Living room with a ceiling medallion and burgundy curtains"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and a white refrigerator"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and white bedding"),
    image("main", "05-photo-05.jpg", "Hallway with wood doors and a cabinet"),
    image("main", "06-photo-06.jpg", "Wood-panelled sunroom with many windows"),
    image("main", "07-photo-07.jpg", "Backyard with a playhouse under large trees"),
    image("main", "08-photo-08.jpg", "Sunny lawn with trees and a neighbouring home"),
  ],
};
