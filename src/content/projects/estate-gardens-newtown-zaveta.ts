import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/estate-gardens-newtown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/estate-gardens-newtown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/estate-gardens-newtown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "estate-gardens-newtown-zaveta",
  title: "An Estate and Gardens — Newtown",
  description:
    "An estate in Newtown by Zaveta Custom Homes — a courtyard, a pool with a spa and stone-stepped gardens.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-22",
      source: { system: "hdphotohub", siteId: 1107098 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "The outdoor rooms are the story: a gravel court, a pool house, a raised spa and terraced gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Estate and Gardens — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "An Estate and Gardens — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "An Estate and Gardens — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "An Estate and Gardens — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "An Estate and Gardens — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "An Estate and Gardens — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "An Estate and Gardens — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "An Estate and Gardens — Newtown — photo 8"),
  ],
};
