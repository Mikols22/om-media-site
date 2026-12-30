import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-october-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-october-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-october-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-october-2021",
  title: "Rolling Farmland at Harvest — Doylestown",
  description:
    "Aerial photography of rolling Bucks County farmland at harvest time in Doylestown, PA, with tractors at work in the fields, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-21",
      source: { system: "hdphotohub", siteId: 404625 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown farmland in October 2021. The photos sweep across patchwork fields at harvest, with tractors and a red grain cart working the land and green pastures stretching to the horizon.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of patchwork fields and woods"),
    image("main", "02-photo-02.jpg", "Aerial view of harvested fields and a tree line"),
    image("main", "03-photo-03.jpg", "Wide fields rolling toward the horizon"),
    image("main", "04-photo-04.jpg", "Tractors working a field"),
    image("main", "05-photo-05.jpg", "Red grain cart parked in a harvested field"),
    image("main", "06-photo-06.jpg", "Aerial view of fields and farmhouses"),
    image("main", "07-photo-07.jpg", "Patchwork fields and woods in autumn"),
    image("main", "08-photo-08.jpg", "Fields with a barn and a tractor"),
  ],
};
