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
  title: "A Pink-Themed Launch Celebration — Be Susan Design",
  description:
    "Event photography of a launch celebration at Be Susan Design's showroom in Holicong, PA, with guests in pink and black gathered for group portraits, photographed by OM Media.",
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
    "OM Media photographed this Be Susan Design launch event in May 2023.",
    "The photos capture guests dressed in bright pink and black, group portraits outside and inside the showroom, and warm candid moments between friends.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Group portrait of guests outside the showroom"),
    image("main", "02-photo-02.jpg", "Guests in pink and black posing together indoors"),
    image("main", "03-photo-03.jpg", "Group portrait in the showroom with decor"),
    image("main", "04-photo-04.jpg", "Two guests smiling together in pink and black"),
    image("main", "05-photo-05.jpg", "Guests posing beside an event display"),
    image("main", "06-photo-06.jpg", "Portrait of a guest in a black lace top"),
  ],
};
