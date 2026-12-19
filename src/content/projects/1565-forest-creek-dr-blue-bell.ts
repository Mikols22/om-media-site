import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1565-forest-creek-dr-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1565-forest-creek-dr-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1565-forest-creek-dr-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1565-forest-creek-dr-blue-bell",
  title: "1565 Forest Creek Dr, Blue Bell",
  description:
    "1565 Forest Creek Dr in Blue Bell — listing photography for Rachel Crowl-McGrath, September 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-16",
      source: { system: "hdphotohub", siteId: 373634 },
    },
  ],

  address: "1565 Forest Creek Dr, Blue Bell, PA",
  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Crowl-McGrath",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Rachel Crowl-McGrath's listing in September 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1565 Forest Creek Dr, Blue Bell — photo 1"),
    image("main", "02-photo-02.jpg", "1565 Forest Creek Dr, Blue Bell — photo 2"),
    image("main", "03-photo-03.jpg", "1565 Forest Creek Dr, Blue Bell — photo 3"),
    image("main", "04-photo-04.jpg", "1565 Forest Creek Dr, Blue Bell — photo 4"),
    image("main", "05-photo-05.jpg", "1565 Forest Creek Dr, Blue Bell — photo 5"),
    image("main", "06-photo-06.jpg", "1565 Forest Creek Dr, Blue Bell — photo 6"),
    image("main", "07-photo-07.jpg", "1565 Forest Creek Dr, Blue Bell — photo 7"),
    image("main", "08-photo-08.jpg", "1565 Forest Creek Dr, Blue Bell — photo 8"),
  ],
};
