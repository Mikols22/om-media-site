import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-washington-crossing-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-washington-crossing-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-washington-crossing-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-washington-crossing-august-2021",
  title: "A Home in Washington Crossing — August 2021",
  description:
    "A home in Washington Crossing, photographed in August 2021.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-25",
      source: { system: "hdphotohub", siteId: 356329 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Washington Crossing: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Washington Crossing — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Washington Crossing — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Washington Crossing — photo 8"),
  ],
};
