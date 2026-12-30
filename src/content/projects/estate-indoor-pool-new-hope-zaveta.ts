import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/estate-indoor-pool-new-hope-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/estate-indoor-pool-new-hope-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/estate-indoor-pool-new-hope-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "estate-indoor-pool-new-hope-zaveta",
  title: "A Grand Estate with an Indoor Pool — New Hope",
  description:
    "Photography of a custom estate in New Hope, PA, built by Zaveta Custom Homes — manicured lawns, a double-height foyer, a blue built-in media wall and a luxurious primary suite — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-28",
      source: { system: "hdphotohub", siteId: 376842 },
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
    "OM Media photographed this New Hope estate for Zaveta Custom Homes in October 2021. The photos show the house across its sweeping lawns and circular drive, a double-height foyer with an iron railing, a blue built-in media wall and an airy primary suite.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the estate across sweeping lawns and a circular drive"),
    image("main", "02-photo-02.jpg", "Double-height foyer with a lantern and iron railing"),
    image("main", "03-photo-03.jpg", "White kitchen with a large pendant light"),
    image("main", "04-photo-04.jpg", "Room with tall windows and a blue built-in media wall"),
    image("main", "05-photo-05.jpg", "Exterior corner of the estate overlooking the lawn"),
    image("main", "06-photo-06.jpg", "Primary suite with a sitting area and a view into the dressing room"),
    image("main", "07-photo-07.jpg", "Double-height living space with tall windows"),
    image("main", "08-photo-08.jpg", "Hallway with a view toward a window"),
  ],
};
