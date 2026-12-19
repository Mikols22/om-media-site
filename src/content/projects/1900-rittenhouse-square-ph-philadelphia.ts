import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1900-rittenhouse-square-ph-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1900-rittenhouse-square-ph-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1900-rittenhouse-square-ph-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1900-rittenhouse-square-ph-philadelphia",
  title: "1900 Rittenhouse Square PH, Philadelphia",
  description:
    "1900 Rittenhouse Square PH in Philadelphia — listing photography for Alon Seltzer, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-11",
      source: { system: "hdphotohub", siteId: 919264 },
    },
  ],

  address: "1900 Rittenhouse Square PH, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Alon Seltzer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Alon Seltzer's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1900 Rittenhouse Square PH, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1900 Rittenhouse Square PH, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1900 Rittenhouse Square PH, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1900 Rittenhouse Square PH, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1900 Rittenhouse Square PH, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1900 Rittenhouse Square PH, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1900 Rittenhouse Square PH, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1900 Rittenhouse Square PH, Philadelphia — photo 8"),
  ],
};
