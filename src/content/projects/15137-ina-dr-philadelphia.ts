import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15137-ina-dr-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15137-ina-dr-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15137-ina-dr-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15137-ina-dr-philadelphia",
  title: "15137 Ina Dr, Philadelphia",
  description:
    "15137 Ina Dr in Philadelphia — listing photography for Martin Millner, October 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-29",
      source: { system: "hdphotohub", siteId: 2631796 },
    },
  ],

  address: "15137 Ina Dr, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in October 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "15137 Ina Dr, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "15137 Ina Dr, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "15137 Ina Dr, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "15137 Ina Dr, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "15137 Ina Dr, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "15137 Ina Dr, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "15137 Ina Dr, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "15137 Ina Dr, Philadelphia — photo 8"),
  ],
};
