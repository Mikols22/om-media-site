import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-swarthmore-january-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-swarthmore-january-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-swarthmore-january-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-swarthmore-january-2023",
  title: "A Light-Filled Modern Retreat — Swarthmore",
  description:
    "Real estate photography of a modern home with walls of windows and treetop views in Swarthmore, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-04",
      source: { system: "hdphotohub", siteId: 828310 },
    },
  ],

  locality: "Swarthmore, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Swarthmore, PA home in January 2023.",
    "The photos show light-filled living rooms with walls of windows overlooking the trees, a spiral staircase and a serene bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with floor-to-ceiling windows and white sofas"),
    image("main", "02-photo-02.jpg", "Sitting room with a white sofa and warm wood trim"),
    image("main", "03-photo-03.jpg", "Living area with a black piano and spiral staircase"),
    image("main", "04-photo-04.jpg", "Living room with large windows and wooded views"),
    image("main", "05-photo-05.jpg", "Bedroom with a plant and wood-trimmed windows"),
  ],
};
