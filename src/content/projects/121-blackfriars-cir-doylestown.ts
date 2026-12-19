import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/121-blackfriars-cir-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/121-blackfriars-cir-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/121-blackfriars-cir-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "121-blackfriars-cir-doylestown",
  title: "121 Blackfriars Cir, Doylestown",
  description:
    "121 Blackfriars Cir in Doylestown — listing photography for Georgi Sensing, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-09",
      source: { system: "hdphotohub", siteId: 336873 },
    },
  ],

  address: "121 Blackfriars Cir, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Georgi Sensing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Georgi Sensing's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "121 Blackfriars Cir, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "121 Blackfriars Cir, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "121 Blackfriars Cir, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "121 Blackfriars Cir, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "121 Blackfriars Cir, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "121 Blackfriars Cir, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "121 Blackfriars Cir, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "121 Blackfriars Cir, Doylestown — photo 8"),
  ],
};
