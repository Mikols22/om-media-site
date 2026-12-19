import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/24-weatherfield-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/24-weatherfield-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/24-weatherfield-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "24-weatherfield-dr-newtown",
  title: "24 Weatherfield Dr, Newtown",
  description:
    "24 Weatherfield Dr in Newtown — listing photography for Linda Danese, January 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-15",
      source: { system: "hdphotohub", siteId: 197491 },
    },
  ],

  address: "24 Weatherfield Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Linda Danese's listing in January 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "24 Weatherfield Dr, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "24 Weatherfield Dr, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "24 Weatherfield Dr, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "24 Weatherfield Dr, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "24 Weatherfield Dr, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "24 Weatherfield Dr, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "24 Weatherfield Dr, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "24 Weatherfield Dr, Newtown — photo 8"),
  ],
};
