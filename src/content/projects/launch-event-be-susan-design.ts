import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/launch-event-be-susan-design";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/launch-event-be-susan-design/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/launch-event-be-susan-design.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "launch-event-be-susan-design",
  title: "A Launch Event — Be Susan Design",
  description:
    "A launch event at Be Susan Design's showroom in Holicong.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-18",
      source: { system: "hdphotohub", siteId: 968224 },
    },
  ],

  locality: "Holicong, PA",

  industries: ["events", "interior-design"],
  services: ["Event photography"],

  credits: [
    {
      name: "Be Susan Design",
      role: "Client",
    },
  ],

  intro: [
    "An evening event in a design showroom, with the guests, the host and the rooms all photographed for the studio's social channels.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Launch Event — Be Susan Design — photo 1"),
    image("main", "02-photo-02.jpg", "A Launch Event — Be Susan Design — photo 2"),
    image("main", "03-photo-03.jpg", "A Launch Event — Be Susan Design — photo 3"),
    image("main", "04-photo-04.jpg", "A Launch Event — Be Susan Design — photo 4"),
    image("main", "05-photo-05.jpg", "A Launch Event — Be Susan Design — photo 5"),
    image("main", "06-photo-06.jpg", "A Launch Event — Be Susan Design — photo 6"),
  ],
};
