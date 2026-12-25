import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-bucks-county-june-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-bucks-county-june-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-bucks-county-june-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-bucks-county-june-2023",
  title: "A Stone Carriage House Retreat — Bucks County",
  description:
    "Photography of a Bucks County property with a stone carriage house, cottages and a fireside living room on wooded grounds in Pennsylvania, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-13",
      source: { system: "hdphotohub", siteId: 987383 },
    },
  ],

  locality: "Bucks County, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Bucks County property in June 2023.",
    "The photos show a stone carriage house with cupola, cottages set among old trees, a living room with a green wall and fireplace, glass-paned doors and a bright breakfast nook.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone carriage house with cupola and wood doors"),
    image("main", "02-photo-02.jpg", "Wooded grounds with lawn and outbuildings"),
    image("main", "03-photo-03.jpg", "Cottage with red door under a large tree"),
    image("main", "04-photo-04.jpg", "Living room with green wall and fireplace"),
    image("main", "05-photo-05.jpg", "Glass-paned double doors with wood trim"),
    image("main", "06-photo-06.jpg", "Small cottage in a clearing among trees"),
    image("main", "07-photo-07.jpg", "Open room with track lighting and seating"),
    image("main", "08-photo-08.jpg", "Breakfast nook with table and pendant"),
  ],
};
