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
    "Architectural photography of a stone house with a glass conservatory in Doylestown, PA, designed by Ford 3 Architects and photographed by OM Media.",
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
    "OM Media photographed this Ford 3 Architects project in November 2023.",
    "The photos show a fieldstone home with a Victorian-style glass conservatory, ornate roof cresting, a stone garage with carriage doors, a flagstone terrace and paneled wood doors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone house with a glass conservatory on the lawn"),
    image("main", "02-photo-02.jpg", "Glass conservatory beside the stone house"),
    image("main", "03-photo-03.jpg", "Stone garage with dark carriage doors"),
    image("main", "04-photo-04.jpg", "Plants inside the conservatory"),
    image("main", "05-photo-05.jpg", "Conservatory roof with ornate cresting against the sky"),
    image("main", "06-photo-06.jpg", "Flagstone terrace beside the stone house"),
    image("main", "07-photo-07.jpg", "Paneled wood double doors"),
    image("main", "08-photo-08.jpg", "Stone house along the driveway"),
  ],
};
