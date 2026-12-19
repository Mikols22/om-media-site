import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9161-green-tree-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9161-green-tree-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9161-green-tree-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9161-green-tree-rd-philadelphia",
  title: "9161 Green Tree Rd, Philadelphia",
  description:
    "9161 Green Tree Rd in Philadelphia — listing photography for Cary Simons, November 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-01",
      source: { system: "hdphotohub", siteId: 406808 },
    },
  ],

  address: "9161 Green Tree Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in November 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "9161 Green Tree Rd, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "9161 Green Tree Rd, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "9161 Green Tree Rd, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "9161 Green Tree Rd, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "9161 Green Tree Rd, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "9161 Green Tree Rd, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "9161 Green Tree Rd, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "9161 Green Tree Rd, Philadelphia — photo 8"),
  ],
};
