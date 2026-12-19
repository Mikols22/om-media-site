import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/academy-house-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/academy-house-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/academy-house-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "academy-house-philadelphia",
  title: "Academy House, Philadelphia",
  description:
    "Academy House in Philadelphia — listing photography for Katy Keyes, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-25",
      source: { system: "hdphotohub", siteId: 1148191 },
    },
  ],

  address: "Academy House, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katy Keyes's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Academy House, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "Academy House, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "Academy House, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "Academy House, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "Academy House, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "Academy House, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "Academy House, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "Academy House, Philadelphia — photo 8"),
  ],
};
