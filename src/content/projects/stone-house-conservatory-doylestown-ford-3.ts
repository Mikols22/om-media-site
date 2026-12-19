import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/stone-house-conservatory-doylestown-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/stone-house-conservatory-doylestown-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/stone-house-conservatory-doylestown-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "stone-house-conservatory-doylestown-ford-3",
  title: "A Stone House and Conservatory — Doylestown",
  description:
    "A stone house with a glass conservatory in Doylestown by Ford 3 Architects.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-02",
      source: { system: "hdphotohub", siteId: 1005401 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "An old stone house with a new steel-and-glass conservatory in the garden, and a reworked kitchen inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Stone House and Conservatory — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Stone House and Conservatory — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Stone House and Conservatory — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Stone House and Conservatory — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Stone House and Conservatory — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Stone House and Conservatory — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Stone House and Conservatory — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Stone House and Conservatory — Doylestown — photo 8"),
  ],
};
