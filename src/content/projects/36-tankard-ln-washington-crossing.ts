import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/36-tankard-ln-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/36-tankard-ln-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/36-tankard-ln-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "36-tankard-ln-washington-crossing",
  title: "36 Tankard Ln, Washington Crossing",
  description:
    "36 Tankard Ln in Washington Crossing — listing photography for Cary Simons, September 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-09",
      source: { system: "hdphotohub", siteId: 364127 },
    },
  ],

  address: "36 Tankard Ln, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in September 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "36 Tankard Ln, Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "36 Tankard Ln, Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "36 Tankard Ln, Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "36 Tankard Ln, Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "36 Tankard Ln, Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "36 Tankard Ln, Washington Crossing — photo 6"),
    image("main", "07-photo-07.jpg", "36 Tankard Ln, Washington Crossing — photo 7"),
  ],
};
