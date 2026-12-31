import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/restaurant-plainsboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/restaurant-plainsboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/restaurant-plainsboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "restaurant-plainsboro",
  title: "A Vibrant Modern Restaurant — Plainsboro",
  description:
    "Interior photography of a vibrant modern restaurant in Plainsboro, NJ, with orange banquettes, a mural wall and counter seating, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-26",
      source: { system: "hdphotohub", siteId: 351570 },
    },
  ],

  locality: "Plainsboro, NJ",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],


  intro: [
    "OM Media photographed this Plainsboro restaurant in August 2021. The photos capture bold orange booths, a hand-painted mural, a counter with bright bar stools and sculptural pendant lighting.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with orange booths, high-top seating and pendant lights"),
    image("main", "02-photo-02.jpg", "Orange banquette seating beneath a large painted mural"),
    image("main", "03-photo-03.jpg", "Counter seating with orange stools beneath woven pendant lights"),
    image("main", "04-photo-04.jpg", "Mural detail above an orange banquette"),
    image("main", "05-photo-05.jpg", "Black dome pendant lights against an orange wall"),
    image("main", "06-photo-06.jpg", "Close-up of a sculptural copper light fixture"),
  ],
};
