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
    "A white shore colonial in Avalon by Asher + Slaunwhite — arched mahogany doors, oak stair rails and a fireside living room.",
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
    "Traditional shore architecture done carefully: a columned front, an arched mahogany entry, and hand-shaped oak on the stair.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Shore Colonial — Avalon — photo 1"),
    image("main", "02-photo-02.jpg", "A Shore Colonial — Avalon — photo 2"),
    image("main", "03-photo-03.jpg", "A Shore Colonial — Avalon — photo 3"),
    image("main", "04-photo-04.jpg", "A Shore Colonial — Avalon — photo 4"),
    image("main", "05-photo-05.jpg", "A Shore Colonial — Avalon — photo 5"),
    image("main", "06-photo-06.jpg", "A Shore Colonial — Avalon — photo 6"),
    image("main", "07-photo-07.jpg", "A Shore Colonial — Avalon — photo 7"),
    image("main", "08-photo-08.jpg", "A Shore Colonial — Avalon — photo 8"),
  ],
};
