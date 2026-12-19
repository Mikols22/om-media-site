import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/14-spruce-dr-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/14-spruce-dr-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/14-spruce-dr-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "14-spruce-dr-holland",
  title: "14 Spruce Dr, Holland",
  description:
    "14 Spruce Dr in Holland — listing photography for Gina Spaziano, January 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-27",
      source: { system: "hdphotohub", siteId: 197538 },
    },
  ],

  address: "14 Spruce Dr, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Gina Spaziano's listing in January 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "14 Spruce Dr, Holland — photo 1"),
    image("main", "02-photo-02.jpg", "14 Spruce Dr, Holland — photo 2"),
    image("main", "03-photo-03.jpg", "14 Spruce Dr, Holland — photo 3"),
    image("main", "04-photo-04.jpg", "14 Spruce Dr, Holland — photo 4"),
    image("main", "05-photo-05.jpg", "14 Spruce Dr, Holland — photo 5"),
    image("main", "06-photo-06.jpg", "14 Spruce Dr, Holland — photo 6"),
    image("main", "07-photo-07.jpg", "14 Spruce Dr, Holland — photo 7"),
    image("main", "08-photo-08.jpg", "14 Spruce Dr, Holland — photo 8"),
  ],
};
