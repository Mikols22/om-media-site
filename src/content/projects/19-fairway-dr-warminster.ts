import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/19-fairway-dr-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/19-fairway-dr-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/19-fairway-dr-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "19-fairway-dr-warminster",
  title: "19 Fairway Dr, Warminster",
  description:
    "19 Fairway Dr in Warminster — listing photography for Martin Millner, October 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-04",
      source: { system: "hdphotohub", siteId: 387688 },
    },
  ],

  address: "19 Fairway Dr, Warminster, PA",
  locality: "Warminster, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in October 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "19 Fairway Dr, Warminster — photo 1"),
    image("main", "02-photo-02.jpg", "19 Fairway Dr, Warminster — photo 2"),
    image("main", "03-photo-03.jpg", "19 Fairway Dr, Warminster — photo 3"),
    image("main", "04-photo-04.jpg", "19 Fairway Dr, Warminster — photo 4"),
    image("main", "05-photo-05.jpg", "19 Fairway Dr, Warminster — photo 5"),
    image("main", "06-photo-06.jpg", "19 Fairway Dr, Warminster — photo 6"),
    image("main", "07-photo-07.jpg", "19 Fairway Dr, Warminster — photo 7"),
    image("main", "08-photo-08.jpg", "19 Fairway Dr, Warminster — photo 8"),
  ],
};
