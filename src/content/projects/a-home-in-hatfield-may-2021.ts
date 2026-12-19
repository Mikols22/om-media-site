import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-hatfield-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-hatfield-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-hatfield-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-hatfield-may-2021",
  title: "A Home in Hatfield — May 2021",
  description:
    "A home in Hatfield, photographed in May 2021.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-20",
      source: { system: "hdphotohub", siteId: 276612 },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Hatfield: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Hatfield — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Hatfield — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Hatfield — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Hatfield — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Hatfield — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Hatfield — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Hatfield — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Hatfield — photo 8"),
  ],
};
