import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8415-prospect-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8415-prospect-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8415-prospect-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8415-prospect-ave-philadelphia",
  title: "8415 Prospect Ave, Philadelphia",
  description:
    "Real estate photography of 8415 Prospect Ave, a stucco home with mature gardens, a coffered living room and island kitchen in Philadelphia, PA, listed by Nina Furia.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-21",
      source: { system: "hdphotohub", siteId: 248920 },
    },
  ],

  address: "8415 Prospect Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8415 Prospect Ave in Philadelphia in April 2021.",
    "Garden paths beneath a red Japanese maple, a coffered living room with a fireplace and piano, a white island kitchen and a cosy attic sitting room stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stucco home behind mature trees and a driveway"),
    image("main", "02-photo-02.jpg", "Entry courtyard beside the house"),
    image("main", "03-photo-03.jpg", "Garden path beneath a red Japanese maple"),
    image("main", "04-photo-04.jpg", "Patio dining set in a shaded garden"),
    image("main", "05-photo-05.jpg", "Living room with a coffered ceiling, fireplace and piano"),
    image("main", "06-photo-06.jpg", "White kitchen with a breakfast bar"),
    image("main", "07-photo-07.jpg", "Attic sitting room with pink chairs and a red rug"),
    image("main", "08-photo-08.jpg", "Kitchen island with dark counters and dining area"),
  ],
};
