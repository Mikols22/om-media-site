import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-ambler-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-ambler-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-ambler-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-ambler-may-2021",
  title: "A Renovated Home with a Botanical Mural — Ambler",
  description:
    "Photography of a renovated Ambler, PA home with a dramatic botanical mural wall, modern baths and a custom walk-in closet, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-19",
      source: { system: "hdphotohub", siteId: 265676 },
    },
  ],

  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Ambler home in May 2021.",
    "A dark botanical mural wall, a bright bedroom with a ceiling fan, a white kitchen with pendant lights and a custom closet with an island stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home exterior with stone and white siding"),
    image("main", "02-photo-02.jpg", "Powder room with blue walls and a dark vanity"),
    image("main", "03-photo-03.jpg", "Room with a dramatic dark botanical mural wall"),
    image("main", "04-photo-04.jpg", "Bright bedroom with a ceiling fan and three windows"),
    image("main", "05-photo-05.jpg", "Bathroom with a dark vanity and glass shower"),
    image("main", "06-photo-06.jpg", "White kitchen with pendant lights"),
    image("main", "07-photo-07.jpg", "Hallway through a doorway with wood floors"),
    image("main", "08-photo-08.jpg", "Walk-in closet with white built-ins and an island"),
  ],
};
