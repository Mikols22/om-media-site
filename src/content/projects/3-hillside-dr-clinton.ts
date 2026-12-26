import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-hillside-dr-clinton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-hillside-dr-clinton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-hillside-dr-clinton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-hillside-dr-clinton",
  title: "3 Hillside Dr, Clinton",
  description:
    "Real estate photography of 3 Hillside Dr, a ranch home with a deck on a wooded lot in Clinton, NJ, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-06",
      source: { system: "hdphotohub", siteId: 884742 },
    },
  ],

  address: "3 Hillside Dr, Clinton, NJ",
  locality: "Clinton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3 Hillside Dr in March 2023.",
    "The listing shows a ranch home with a front lawn, bright rooms with hardwood floors, a white kitchen, a lower level with laundry and a rear deck under mature trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home with a front lawn in Clinton"),
    image("main", "02-photo-02.jpg", "Bright room with hardwood floors and windows"),
    image("main", "03-photo-03.jpg", "White kitchen with a ceiling fan"),
    image("main", "04-photo-04.jpg", "Room with hardwood floors and two windows"),
    image("main", "05-photo-05.jpg", "Bathroom with a tub and shower"),
    image("main", "06-photo-06.jpg", "Lower level with laundry and storage"),
    image("main", "07-photo-07.jpg", "Rear deck with a wood railing"),
    image("main", "08-photo-08.jpg", "Back yard with mature trees"),
  ],
};
