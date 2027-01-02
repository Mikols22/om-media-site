import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-ambler-march-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-ambler-march-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-ambler-march-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-ambler-march-2021-2",
  title: "A Classic Colonial with a Finished Lower Level — Ambler",
  description:
    "Photography of a classic colonial with black shutters, a white kitchen and a finished lower-level family room in Ambler, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-02",
      source: { system: "hdphotohub", siteId: 214079 },
    },
  ],

  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Ambler home in March 2021.",
    "The photos show a traditional colonial facade, a white kitchen with an island, a four-poster primary bedroom and a comfortable lower-level family room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with black shutters and a curved driveway"),
    image("main", "02-photo-02.jpg", "Living room with a daybed, armchair and framed art"),
    image("main", "03-photo-03.jpg", "White kitchen with an island, chandelier and built-in desk"),
    image("main", "04-photo-04.jpg", "Bedroom with a four-poster bed and soft yellow walls"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and sage walls"),
    image("main", "06-photo-06.jpg", "Laundry room with a washer, dryer and shelving"),
    image("main", "07-photo-07.jpg", "Finished lower level with leather seating and carpet"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck and lawn"),
  ],
};
