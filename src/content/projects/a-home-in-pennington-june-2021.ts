import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pennington-june-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pennington-june-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pennington-june-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pennington-june-2021",
  title: "A Stone Farmhouse with Rolling Fields — Pennington",
  description:
    "Aerial and property photography of a stone farmhouse set among rolling fields, lawns and a pond in Pennington, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-17",
      source: { system: "hdphotohub", siteId: 295421 },
    },
  ],

  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pennington property in June 2021.",
    "Aerial views show sweeping green farmland, while the ground-level photos capture a stone farmhouse, broad lawns and a tree-lined pond.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of rolling green farmland and wooded hedgerows around the property"),
    image("main", "02-photo-02.jpg", "Wide aerial view of fields stretching to the horizon under a blue sky"),
    image("main", "03-photo-03.jpg", "Open meadow with a fence line and distant trees"),
    image("main", "04-photo-04.jpg", "Gravel path through tall trees toward the house"),
    image("main", "05-photo-05.jpg", "Stone farmhouse set back across a wide mown lawn"),
    image("main", "06-photo-06.jpg", "Pond framed by trees and tall grasses"),
    image("main", "07-photo-07.jpg", "Stone farmhouse with a covered porch beside mature trees"),
    image("main", "08-photo-08.jpg", "Still pond reflecting the blue sky, surrounded by greenery"),
  ],
};
