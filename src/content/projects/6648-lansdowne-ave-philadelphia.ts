import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6648-lansdowne-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6648-lansdowne-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6648-lansdowne-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6648-lansdowne-ave-philadelphia",
  title: "6648 Lansdowne Ave, Philadelphia",
  description:
    "Real estate photography of 6648 Lansdowne Ave, a corner rowhome with bright refreshed rooms in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-09",
      source: { system: "hdphotohub", siteId: 1458364 },
    },
  ],

  address: "6648 Lansdowne Ave, Philadelphia, PA",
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
    "OM Media photographed 6648 Lansdowne Ave in May 2024.",
    "The photos show a corner rowhome with a stucco exterior, a kitchen with a butcher-block counter, sunny rooms with wood-look floors and large windows, and bedrooms with ceiling fans.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Corner rowhome on a city street"),
    image("main", "02-photo-02.jpg", "Kitchen with a butcher-block counter and windows"),
    image("main", "03-photo-03.jpg", "Bright room with gray walls and wood-look floors"),
    image("main", "04-photo-04.jpg", "Sunny room with large windows and wood-look floors"),
    image("main", "05-photo-05.jpg", "Room with a ceiling fan and windows to the street"),
    image("main", "06-photo-06.jpg", "Kitchen area with wood cabinets and a window"),
    image("main", "07-photo-07.jpg", "Bedroom with a red carpet and ceiling fan"),
    image("main", "08-photo-08.jpg", "Bedroom with wood closet doors and street-view windows"),
  ],
};
