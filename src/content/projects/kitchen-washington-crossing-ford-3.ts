import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-washington-crossing-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-washington-crossing-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-washington-crossing-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-washington-crossing-ford-3",
  title: "A Garden Kitchen — Washington Crossing",
  description:
    "Architectural photography of a garden kitchen addition in Washington Crossing, PA, designed by Ford 3 Architects.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-09",
      source: { system: "hdphotohub", siteId: 2681252 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "OM Media photographed this project for Ford 3 Architects in December 2025.",
    "A long maple island, sage walls and a wall of glass open the kitchen to the garden, wrapped by a new cedar-clad addition.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open kitchen with a long maple island and pendants"),
    image("main", "02-photo-02.jpg", "Breakfast nook beside garden windows"),
    image("main", "03-photo-03.jpg", "Maple cabinetry and sage walls"),
    image("main", "04-photo-04.jpg", "Homeowner at a maple work table"),
    image("main", "05-photo-05.jpg", "Maple counter edge detail"),
    image("main", "06-photo-06.jpg", "Carved white panel detail"),
    image("main", "07-photo-07.jpg", "Cedar-clad kitchen addition from the garden"),
    image("main", "08-photo-08.jpg", "Roof edge against the sky"),
  ],
};
