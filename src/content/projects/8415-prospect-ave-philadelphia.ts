import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8415-prospect-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8415-prospect-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8415-prospect-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8415-prospect-ave-philadelphia",
  title: "8415 Prospect Ave, Philadelphia",
  description:
    "8415 Prospect Ave in Philadelphia — listing photography for Nina Furia, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-21",
      source: { system: "hdphotohub", siteId: 248920 },
    },
  ],

  address: "8415 Prospect Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Nina Furia's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8415 Prospect Ave, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "8415 Prospect Ave, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "8415 Prospect Ave, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "8415 Prospect Ave, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "8415 Prospect Ave, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "8415 Prospect Ave, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "8415 Prospect Ave, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "8415 Prospect Ave, Philadelphia — photo 8"),
  ],
};
