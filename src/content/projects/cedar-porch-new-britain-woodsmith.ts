import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/cedar-porch-new-britain-woodsmith";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/cedar-porch-new-britain-woodsmith/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/cedar-porch-new-britain-woodsmith.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "cedar-porch-new-britain-woodsmith",
  title: "A Cedar Porch — New Britain",
  description:
    "A covered cedar porch in New Britain by Woodsmith Construction.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-11",
      source: { system: "hdphotohub", siteId: 594738 },
    },
  ],

  locality: "New Britain, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Woodsmith Construction",
      role: "Builder",
    },
  ],

  intro: [
    "Warm cedar ceilings and posts on a new porch across the back of the house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Cedar Porch — New Britain — photo 1"),
    image("main", "02-photo-02.jpg", "A Cedar Porch — New Britain — photo 2"),
    image("main", "03-photo-03.jpg", "A Cedar Porch — New Britain — photo 3"),
    image("main", "04-photo-04.jpg", "A Cedar Porch — New Britain — photo 4"),
    image("main", "05-photo-05.jpg", "A Cedar Porch — New Britain — photo 5"),
    image("main", "06-photo-06.jpg", "A Cedar Porch — New Britain — photo 6"),
  ],
};
