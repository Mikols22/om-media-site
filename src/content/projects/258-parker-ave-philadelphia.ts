import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/258-parker-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/258-parker-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/258-parker-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "258-parker-ave-philadelphia",
  title: "258 Parker Ave, Philadelphia",
  description:
    "258 Parker Ave in Philadelphia — listing photography for Juliana Martell, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-26",
      source: { system: "hdphotohub", siteId: 945166 },
    },
  ],

  address: "258 Parker Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "258 Parker Ave, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "258 Parker Ave, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "258 Parker Ave, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "258 Parker Ave, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "258 Parker Ave, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "258 Parker Ave, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "258 Parker Ave, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "258 Parker Ave, Philadelphia — photo 8"),
  ],
};
