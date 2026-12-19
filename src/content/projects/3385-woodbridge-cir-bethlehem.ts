import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3385-woodbridge-cir-bethlehem";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3385-woodbridge-cir-bethlehem/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3385-woodbridge-cir-bethlehem.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3385-woodbridge-cir-bethlehem",
  title: "3385 Woodbridge Cir, Bethlehem",
  description:
    "3385 Woodbridge Cir in Bethlehem — listing photography for Petrina Unger, June 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-24",
      source: { system: "hdphotohub", siteId: 1015607 },
    },
  ],

  address: "3385 Woodbridge Cir, Bethlehem, PA",
  locality: "Bethlehem, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Petrina Unger",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Petrina Unger's listing in June 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3385 Woodbridge Cir, Bethlehem — photo 1"),
    image("main", "02-photo-02.jpg", "3385 Woodbridge Cir, Bethlehem — photo 2"),
    image("main", "03-photo-03.jpg", "3385 Woodbridge Cir, Bethlehem — photo 3"),
    image("main", "04-photo-04.jpg", "3385 Woodbridge Cir, Bethlehem — photo 4"),
    image("main", "05-photo-05.jpg", "3385 Woodbridge Cir, Bethlehem — photo 5"),
    image("main", "06-photo-06.jpg", "3385 Woodbridge Cir, Bethlehem — photo 6"),
    image("main", "07-photo-07.jpg", "3385 Woodbridge Cir, Bethlehem — photo 7"),
    image("main", "08-photo-08.jpg", "3385 Woodbridge Cir, Bethlehem — photo 8"),
  ],
};
