import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-colonial-avalon-asher";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-colonial-avalon-asher/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-colonial-avalon-asher.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shore-colonial-avalon-asher",
  title: "A Shore Colonial — Avalon",
  description:
    "Architectural photography of a shingle-style shore colonial with a garden cottage, arched wood doors and a sculptural staircase in Avalon, NJ, designed by Susan Asher of Asher + Slaunwhite Architects and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-02",
      source: { system: "hdphotohub", siteId: 2166082 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Susan Asher",
      role: "Architect",
      company: "Asher + Slaunwhite Architects",
    },
  ],

  intro: [
    "OM Media photographed this shore colonial in Avalon for Asher + Slaunwhite Architects in May 2025.",
    "The photos show the grand white façade with porches, a garden cottage with double wood doors, arched mahogany entry doors, a winding white staircase and a living room with a fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White shore colonial with layered porches and a brick chimney"),
    image("main", "02-photo-02.jpg", "Garden cottage with double wood doors and stepping-stone lawn"),
    image("main", "03-photo-03.jpg", "Small garden cottage with wood doors beside the main house"),
    image("main", "04-photo-04.jpg", "Arched double mahogany doors in a white entry"),
    image("main", "05-photo-05.jpg", "Staircase with natural wood treads and white balusters"),
    image("main", "06-photo-06.jpg", "Winding white staircase seen from above"),
    image("main", "07-photo-07.jpg", "Close-up detail of natural wood stair treads"),
    image("main", "08-photo-08.jpg", "Living room with a fireplace, mounted television and navy seating"),
  ],
};
