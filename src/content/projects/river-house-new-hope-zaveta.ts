import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/river-house-new-hope-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/river-house-new-hope-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/river-house-new-hope-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "river-house-new-hope-zaveta",
  title: "A River House — New Hope",
  description:
    "A house above the river in New Hope by Zaveta Custom Homes — a carriage lantern, a covered terrace and the garage pavilion.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-28",
      source: { system: "hdphotohub", siteId: 379872 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Exteriors and details for the builder: the lantern at the door, a deck over the trees and the outbuilding.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A River House — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A River House — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A River House — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A River House — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A River House — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A River House — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A River House — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A River House — New Hope — photo 8"),
  ],
};
