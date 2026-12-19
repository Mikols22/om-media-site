import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/542-queen-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/542-queen-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/542-queen-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "542-queen-st-philadelphia",
  title: "542 Queen St, Philadelphia",
  description:
    "542 Queen St in Philadelphia — listing photography for Franz Rabauer, March 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-31",
      source: { system: "hdphotohub", siteId: 916167 },
    },
  ],

  address: "542 Queen St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Franz Rabauer's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "542 Queen St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "542 Queen St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "542 Queen St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "542 Queen St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "542 Queen St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "542 Queen St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "542 Queen St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "542 Queen St, Philadelphia — photo 8"),
  ],
};
