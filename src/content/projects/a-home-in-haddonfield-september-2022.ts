import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-haddonfield-september-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-haddonfield-september-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-haddonfield-september-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-haddonfield-september-2022",
  title: "A Home in Haddonfield — September 2022",
  description:
    "A home in Haddonfield, photographed in September 2022.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-29",
      source: { system: "hdphotohub", siteId: 747980 },
    },
  ],

  locality: "Haddonfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Haddonfield: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Haddonfield — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Haddonfield — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Haddonfield — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Haddonfield — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Haddonfield — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Haddonfield — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Haddonfield — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Haddonfield — photo 8"),
  ],
};
