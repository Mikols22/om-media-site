import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/624-high-st-bethlehem";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/624-high-st-bethlehem/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/624-high-st-bethlehem.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "624-high-st-bethlehem",
  title: "624 High St, Bethlehem",
  description:
    "624 High St in Bethlehem — listing photography for Sky Kiziltug, July 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-06",
      source: { system: "hdphotohub", siteId: 302404 },
    },
  ],

  address: "624 High St, Bethlehem, PA",
  locality: "Bethlehem, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Sky Kiziltug's listing in July 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "624 High St, Bethlehem — photo 1"),
    image("main", "02-photo-02.jpg", "624 High St, Bethlehem — photo 2"),
    image("main", "03-photo-03.jpg", "624 High St, Bethlehem — photo 3"),
    image("main", "04-photo-04.jpg", "624 High St, Bethlehem — photo 4"),
    image("main", "05-photo-05.jpg", "624 High St, Bethlehem — photo 5"),
    image("main", "06-photo-06.jpg", "624 High St, Bethlehem — photo 6"),
    image("main", "07-photo-07.jpg", "624 High St, Bethlehem — photo 7"),
    image("main", "08-photo-08.jpg", "624 High St, Bethlehem — photo 8"),
  ],
};
