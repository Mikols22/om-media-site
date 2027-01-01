import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-april-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-april-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-april-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-april-2021",
  title: "A Stylish City Rowhome with a Spiral Stair — Philadelphia",
  description:
    "Photography of a styled Philadelphia, PA rowhome with a spiral staircase, white kitchen and private patio, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-30",
      source: { system: "hdphotohub", siteId: 257300 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia rowhome in April 2021.",
    "A long living room with hardwood floors, a white kitchen with a round dining table, a spiral staircase and a private rear patio stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Long living room with a white sofa and hardwood floors"),
    image("main", "02-photo-02.jpg", "Bathroom with black-and-white tile and a white sink"),
    image("main", "03-photo-03.jpg", "Bathroom with a tub and shelves"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and wood dresser"),
    image("main", "05-photo-05.jpg", "Living area with an arched cabinet and staircase"),
    image("main", "06-photo-06.jpg", "White kitchen with a round table and pendant light"),
    image("main", "07-photo-07.jpg", "Private rear patio with seating"),
    image("main", "08-photo-08.jpg", "Living room with a spiral staircase and leather sofa"),
  ],
};
