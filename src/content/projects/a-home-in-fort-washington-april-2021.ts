import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-fort-washington-april-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-fort-washington-april-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-fort-washington-april-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-fort-washington-april-2021",
  title: "A Red Barn-Style Farmhouse with Gardens — Fort Washington",
  description:
    "Photography of a red board-and-batten farmhouse with a brick patio, garden paths and warm traditional interiors in Fort Washington, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-12",
      source: { system: "hdphotohub", siteId: 241343 },
    },
  ],

  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Fort Washington home in April 2021.",
    "Red board-and-batten siding, a winding garden path, a herringbone brick patio and a wooden garden shed stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red farmhouse with a curving garden path and blooming trees"),
    image("main", "02-photo-02.jpg", "Red siding above a herringbone brick patio"),
    image("main", "03-photo-03.jpg", "Living room with a wood secretary desk and bookshelves"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets and a white range"),
    image("main", "05-photo-05.jpg", "Bedroom with a TV and radiator"),
    image("main", "06-photo-06.jpg", "Bedroom with a wood armoire"),
    image("main", "07-photo-07.jpg", "Home office with coral walls and a desk"),
    image("main", "08-photo-08.jpg", "Wooden garden shed beside a fenced lawn"),
  ],
};
