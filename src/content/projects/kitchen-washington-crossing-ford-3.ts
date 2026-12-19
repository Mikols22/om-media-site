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
    "A kitchen and family room opening onto the garden in Washington Crossing, by Ford 3 Architects.",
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
    "A long island, a wall of windows and a soft green palette, photographed bright.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Garden Kitchen — Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "A Garden Kitchen — Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "A Garden Kitchen — Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "A Garden Kitchen — Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "A Garden Kitchen — Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "A Garden Kitchen — Washington Crossing — photo 6"),
    image("main", "07-photo-07.jpg", "A Garden Kitchen — Washington Crossing — photo 7"),
    image("main", "08-photo-08.jpg", "A Garden Kitchen — Washington Crossing — photo 8"),
  ],
};
