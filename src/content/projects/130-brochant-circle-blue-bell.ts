import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/130-brochant-circle-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/130-brochant-circle-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/130-brochant-circle-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "130-brochant-circle-blue-bell",
  title: "130 Brochant Circle, Blue Bell",
  description:
    "130 Brochant Circle in Blue Bell — listing photography for Rachel Crowl-McGrath, November 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-19",
      source: { system: "hdphotohub", siteId: 423677 },
    },
  ],

  address: "130 Brochant Circle, Blue Bell, PA",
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
    "Photographed for Rachel Crowl-McGrath's listing in November 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "130 Brochant Circle, Blue Bell — photo 1"),
    image("main", "02-photo-02.jpg", "130 Brochant Circle, Blue Bell — photo 2"),
    image("main", "03-photo-03.jpg", "130 Brochant Circle, Blue Bell — photo 3"),
    image("main", "04-photo-04.jpg", "130 Brochant Circle, Blue Bell — photo 4"),
    image("main", "05-photo-05.jpg", "130 Brochant Circle, Blue Bell — photo 5"),
    image("main", "06-photo-06.jpg", "130 Brochant Circle, Blue Bell — photo 6"),
    image("main", "07-photo-07.jpg", "130 Brochant Circle, Blue Bell — photo 7"),
    image("main", "08-photo-08.jpg", "130 Brochant Circle, Blue Bell — photo 8"),
  ],
};
