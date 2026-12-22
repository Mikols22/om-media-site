import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-utah";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-utah/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-utah.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-utah",
  title: "Portraits — Taylorsville, Utah",
  description:
    "Outdoor portrait photography in Taylorsville, Utah, with green golf-course lawns and mountain views behind, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-23",
      source: { system: "hdphotohub", siteId: 1801854 },
    },
  ],

  locality: "Taylorsville, UT",

  industries: ["headshots"],
  services: ["Headshots", "Portrait photography"],


  intro: [
    "OM Media photographed these outdoor portraits in Taylorsville, Utah, in October 2024.",
    "The set includes a sharp business portrait against greenery, a wide mountain landscape and relaxed group portraits on the grass.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Smiling business portrait in a gray blazer in front of green foliage"),
    image("main", "02-photo-02.jpg", "Wide view of a green lawn and trees with mountains behind"),
    image("main", "03-photo-03.jpg", "Two men posing together on a lawn with mountains in the distance"),
    image("main", "04-photo-04.jpg", "Small group posing together on the grass with trees behind"),
  ],
};
