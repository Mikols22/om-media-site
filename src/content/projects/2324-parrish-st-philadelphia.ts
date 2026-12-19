import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2324-parrish-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2324-parrish-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2324-parrish-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2324-parrish-st-philadelphia",
  title: "2324 Parrish St, Philadelphia",
  description:
    "2324 Parrish St in Philadelphia — listing photography for Sky Kiziltug, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-09",
      source: { system: "hdphotohub", siteId: 339623 },
    },
  ],

  address: "2324 Parrish St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Sky Kiziltug's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2324 Parrish St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "2324 Parrish St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "2324 Parrish St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "2324 Parrish St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "2324 Parrish St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "2324 Parrish St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "2324 Parrish St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "2324 Parrish St, Philadelphia — photo 8"),
  ],
};
