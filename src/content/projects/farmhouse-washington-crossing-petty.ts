import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/farmhouse-washington-crossing-petty";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/farmhouse-washington-crossing-petty/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/farmhouse-washington-crossing-petty.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "farmhouse-washington-crossing-petty",
  title: "A Farmhouse — Washington Crossing",
  description:
    "A farmhouse in Washington Crossing by Joel Petty — a timber stair, a tiled bath and wide-board floors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-27",
      source: { system: "hdphotohub", siteId: 444636 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joel Petty",
      role: "Architect",
    },
  ],

  intro: [
    "A white farmhouse with a deep porch, photographed inside and out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Farmhouse — Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "A Farmhouse — Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "A Farmhouse — Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "A Farmhouse — Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "A Farmhouse — Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "A Farmhouse — Washington Crossing — photo 6"),
    image("main", "07-photo-07.jpg", "A Farmhouse — Washington Crossing — photo 7"),
    image("main", "08-photo-08.jpg", "A Farmhouse — Washington Crossing — photo 8"),
  ],
};
