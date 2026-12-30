import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-october-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-october-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-october-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-october-2021-2",
  title: "A Farmstead Among Golden Fields — Doylestown",
  description:
    "Aerial photography of a farmstead with silos, a white cape house and golden harvested fields in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-21",
      source: { system: "hdphotohub", siteId: 404627 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown farmstead from the air in October 2021. The photos show patchwork fields at harvest, a cluster of silos and farm buildings, and a white dormered cape tucked among the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of golden fields bordered by woods"),
    image("main", "02-photo-02.jpg", "Aerial view of farm fields stretching to the horizon"),
    image("main", "03-photo-03.jpg", "Farm buildings and silos beside the fields"),
    image("main", "04-photo-04.jpg", "White dormered cape house among trees"),
    image("main", "05-photo-05.jpg", "Aerial view of a field and farm buildings"),
    image("main", "06-photo-06.jpg", "Long golden field edged with autumn trees"),
    image("main", "07-photo-07.jpg", "Fields and woods under a pale sky"),
    image("main", "08-photo-08.jpg", "Overhead view of silos and farm buildings beside a field"),
  ],
};
