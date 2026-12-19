import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/santee-mill-rd-bethlehem";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/santee-mill-rd-bethlehem/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/santee-mill-rd-bethlehem.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "santee-mill-rd-bethlehem",
  title: "Santee Mill Rd, Bethlehem",
  description:
    "Santee Mill Rd in Bethlehem — listing photography for Petrina Unger, July 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-01",
      source: { system: "hdphotohub", siteId: 304415 },
    },
  ],

  address: "Santee Mill Rd, Bethlehem, PA",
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
    "Photographed for Petrina Unger's listing in July 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Santee Mill Rd, Bethlehem — photo 1"),
    image("main", "02-photo-02.jpg", "Santee Mill Rd, Bethlehem — photo 2"),
    image("main", "03-photo-03.jpg", "Santee Mill Rd, Bethlehem — photo 3"),
    image("main", "04-photo-04.jpg", "Santee Mill Rd, Bethlehem — photo 4"),
    image("main", "05-photo-05.jpg", "Santee Mill Rd, Bethlehem — photo 5"),
    image("main", "06-photo-06.jpg", "Santee Mill Rd, Bethlehem — photo 6"),
    image("main", "07-photo-07.jpg", "Santee Mill Rd, Bethlehem — photo 7"),
    image("main", "08-photo-08.jpg", "Santee Mill Rd, Bethlehem — photo 8"),
  ],
};
