import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-easton-december-2020";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-easton-december-2020/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-easton-december-2020.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-easton-december-2020",
  title: "A Home in Easton — December 2020",
  description:
    "A home in Easton, photographed in December 2020.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2020",
      date: "2020-12-30",
      source: { system: "hdphotohub", siteId: 186979 },
    },
  ],

  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Easton: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Easton — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Easton — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Easton — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Easton — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Easton — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Easton — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Easton — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Easton — photo 8"),
  ],
};
