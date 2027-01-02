import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-interior-newtown-petty";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-interior-newtown-petty/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-interior-newtown-petty.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-interior-newtown-petty",
  title: "A Modern Interior — Newtown",
  description:
    "Interior photography of a modern home in Newtown, PA, by Joel Petty, featuring a white kitchen with a large island, open living spaces and a spa-style bath, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-08",
      source: { system: "hdphotohub", siteId: 193588 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joel Petty",
      role: "Architect",
    },
  ],

  intro: [
    "OM Media photographed this Newtown interior for Joel Petty in January 2021.",
    "The photos show a white kitchen with lantern pendants and beams, warm wood floors, a bedroom with a rattan mirror wall and a bath with a freestanding tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining nook with a wood table and framed art"),
    image("main", "02-photo-02.jpg", "White kitchen with a large island, lantern pendants and wood beams"),
    image("main", "03-photo-03.jpg", "Living area with a fireplace and wood floors"),
    image("main", "04-photo-04.jpg", "Sitting room with an orange ottoman and dark coffee table"),
    image("main", "05-photo-05.jpg", "Hallway with a black barn door and wood floors"),
    image("main", "06-photo-06.jpg", "Bedroom with round rattan mirrors and a wood dresser"),
    image("main", "07-photo-07.jpg", "Bathroom with a freestanding tub and pebble tile floor"),
    image("main", "08-photo-08.jpg", "Kitchen island with a farmhouse sink and open staircase beyond"),
  ],
};
