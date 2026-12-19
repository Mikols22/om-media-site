import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-fort-washington-april-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-fort-washington-april-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-fort-washington-april-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-fort-washington-april-2021",
  title: "A Home in Fort Washington — April 2021",
  description:
    "A home in Fort Washington, photographed in April 2021.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-12",
      source: { system: "hdphotohub", siteId: 241343 },
    },
  ],

  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Fort Washington: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Fort Washington — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Fort Washington — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Fort Washington — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Fort Washington — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Fort Washington — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Fort Washington — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Fort Washington — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Fort Washington — photo 8"),
  ],
};
