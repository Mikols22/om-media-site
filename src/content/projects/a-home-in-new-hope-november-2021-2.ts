import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-november-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-november-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-november-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-november-2021-2",
  title: "A Home in New Hope — November 2021 (2)",
  description:
    "A home in New Hope, photographed in November 2021.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-16",
      source: { system: "hdphotohub", siteId: 422249 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in New Hope: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A home in New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A home in New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A home in New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A home in New Hope — photo 5"),
  ],
};
