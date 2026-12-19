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
    "Outdoor portraits in Utah with the mountains behind.",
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
    "An out-of-state job: portraits made outside so the Wasatch mountains form the backdrop.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Portraits — Taylorsville, Utah — photo 1"),
    image("main", "02-photo-02.jpg", "Portraits — Taylorsville, Utah — photo 2"),
    image("main", "03-photo-03.jpg", "Portraits — Taylorsville, Utah — photo 3"),
    image("main", "04-photo-04.jpg", "Portraits — Taylorsville, Utah — photo 4"),
  ],
};
