import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1802-chestnut-hollow-ln-west-chester";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1802-chestnut-hollow-ln-west-chester/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1802-chestnut-hollow-ln-west-chester.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1802-chestnut-hollow-ln-west-chester",
  title: "1802 Chestnut Hollow Ln, West Chester",
  description:
    "1802 Chestnut Hollow Ln in West Chester — listing photography for Mark Hildebrand, October 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-09",
      source: { system: "hdphotohub", siteId: 1155577 },
    },
  ],

  address: "1802 Chestnut Hollow Ln, West Chester, PA",
  locality: "West Chester, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mark Hildebrand's listing in October 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1802 Chestnut Hollow Ln, West Chester — photo 1"),
    image("main", "02-photo-02.jpg", "1802 Chestnut Hollow Ln, West Chester — photo 2"),
    image("main", "03-photo-03.jpg", "1802 Chestnut Hollow Ln, West Chester — photo 3"),
    image("main", "04-photo-04.jpg", "1802 Chestnut Hollow Ln, West Chester — photo 4"),
    image("main", "05-photo-05.jpg", "1802 Chestnut Hollow Ln, West Chester — photo 5"),
    image("main", "06-photo-06.jpg", "1802 Chestnut Hollow Ln, West Chester — photo 6"),
    image("main", "07-photo-07.jpg", "1802 Chestnut Hollow Ln, West Chester — photo 7"),
    image("main", "08-photo-08.jpg", "1802 Chestnut Hollow Ln, West Chester — photo 8"),
  ],
};
