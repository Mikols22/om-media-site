import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/estate-gardens-newtown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/estate-gardens-newtown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/estate-gardens-newtown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "estate-gardens-newtown-zaveta",
  title: "An Estate and Gardens — Newtown",
  description:
    "Photography of an estate in Newtown, PA, by Zaveta Custom Homes, with a motor court, a stone-walled patio, a pool and spa and stepped gardens, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-22",
      source: { system: "hdphotohub", siteId: 1107098 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Newtown estate for Zaveta Custom Homes in September 2023.",
    "The photos show the stone-and-siding home behind a circular drive, a multi-car garage, a covered patio with a fireplace and wood ceiling, a pool with a raised spa and stone-stepped garden terraces.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Estate home behind a circular gravel motor court"),
    image("main", "02-photo-02.jpg", "Side of the home with a multi-car garage"),
    image("main", "03-photo-03.jpg", "Covered patio with a wood ceiling, stone wall and television"),
    image("main", "04-photo-04.jpg", "Swimming pool with lounge chairs and umbrellas"),
    image("main", "05-photo-05.jpg", "Raised stone spa spilling into the pool"),
    image("main", "06-photo-06.jpg", "Stone corner of the home with a window"),
    image("main", "07-photo-07.jpg", "Stone gable with a wrought-iron balcony"),
    image("main", "08-photo-08.jpg", "Garden terrace with stone steps and outdoor seating"),
  ],
};
