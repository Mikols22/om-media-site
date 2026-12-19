import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-flourtown-march-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-flourtown-march-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-flourtown-march-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-flourtown-march-2021",
  title: "A Home in Flourtown — March 2021",
  description:
    "A home in Flourtown, photographed in March 2021.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-29",
      source: { system: "hdphotohub", siteId: 234977 },
    },
  ],

  locality: "Flourtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Flourtown: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Flourtown — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Flourtown — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Flourtown — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Flourtown — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Flourtown — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Flourtown — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Flourtown — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Flourtown — photo 8"),
  ],
};
