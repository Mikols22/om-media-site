import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1405-w-fernbrook-dr-warrington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1405-w-fernbrook-dr-warrington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1405-w-fernbrook-dr-warrington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1405-w-fernbrook-dr-warrington",
  title: "1405 W Fernbrook Dr, Warrington",
  description:
    "1405 W Fernbrook Dr in Warrington — listing photography for Martin Millner, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-30",
      source: { system: "hdphotohub", siteId: 359489 },
    },
  ],

  address: "1405 W Fernbrook Dr, Warrington, PA",
  locality: "Warrington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1405 W Fernbrook Dr, Warrington — photo 1"),
    image("main", "02-photo-02.jpg", "1405 W Fernbrook Dr, Warrington — photo 2"),
    image("main", "03-photo-03.jpg", "1405 W Fernbrook Dr, Warrington — photo 3"),
    image("main", "04-photo-04.jpg", "1405 W Fernbrook Dr, Warrington — photo 4"),
    image("main", "05-photo-05.jpg", "1405 W Fernbrook Dr, Warrington — photo 5"),
    image("main", "06-photo-06.jpg", "1405 W Fernbrook Dr, Warrington — photo 6"),
    image("main", "07-photo-07.jpg", "1405 W Fernbrook Dr, Warrington — photo 7"),
    image("main", "08-photo-08.jpg", "1405 W Fernbrook Dr, Warrington — photo 8"),
  ],
};
