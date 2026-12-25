import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-may-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-may-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-may-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-may-2023",
  title: "Rolling Farm Fields from Above — Doylestown",
  description:
    "Aerial drone photography of rolling farm fields, tree rows and woodland in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-27",
      source: { system: "hdphotohub", siteId: 990892 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown property from the air in May 2023.",
    "The drone views show neat rows of trees and crops stretching across green countryside under a hazy spring sky.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of tree rows across farmland"),
    image("main", "02-photo-02.jpg", "Aerial view of fields and planted rows"),
    image("main", "03-photo-03.jpg", "Wide aerial view over green farmland"),
    image("main", "04-photo-04.jpg", "Aerial view of rows bordered by woodland"),
    image("main", "05-photo-05.jpg", "Drone view over fields and tree lines"),
    image("main", "06-photo-06.jpg", "Aerial view of planted rows and pale fields"),
    image("main", "07-photo-07.jpg", "Aerial view of farmland toward the horizon"),
    image("main", "08-photo-08.jpg", "Wide drone view of fields and woods"),
  ],
};
