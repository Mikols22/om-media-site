import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/45-david-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/45-david-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/45-david-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "45-david-dr-newtown",
  title: "45 David Dr, Newtown",
  description:
    "45 David Dr in Newtown — listing photography for Martin Millner, December 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-09",
      source: { system: "hdphotohub", siteId: 437086 },
    },
  ],

  address: "45 David Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in December 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "45 David Dr, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "45 David Dr, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "45 David Dr, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "45 David Dr, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "45 David Dr, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "45 David Dr, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "45 David Dr, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "45 David Dr, Newtown — photo 8"),
  ],
};
