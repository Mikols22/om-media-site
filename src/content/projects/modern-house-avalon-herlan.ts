import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-house-avalon-herlan";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-house-avalon-herlan/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-house-avalon-herlan.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-house-avalon-herlan",
  title: "A Modern Grey House — Avalon",
  description:
    "A crisp modern house in Avalon by Asher + Slaunwhite with interiors by Outside Interiors — dark cladding outside, timber trusses and white rooms within.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-03",
      source: { system: "hdphotohub", siteId: 1034274 },
    },
    {
      id: "s876090",
      label: "May 2023",
      date: "2023-05-03",
      source: { system: "hdphotohub", siteId: 876090 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["architecture", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Susan Asher",
      role: "Architect",
      company: "Asher + Slaunwhite Architects",
    },
    {
      name: "Outside Interiors",
      role: "Interior Designer",
    },
  ],

  intro: [
    "Hard-edged and dark from the street, open and light inside: a vaulted great room under exposed trusses, white-washed floors and a wall of glass to the deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Modern Grey House — Avalon — photo 1"),
    image("main", "02-photo-02.jpg", "A Modern Grey House — Avalon — photo 2"),
    image("main", "03-photo-03.jpg", "A Modern Grey House — Avalon — photo 3"),
    image("main", "04-photo-04.jpg", "A Modern Grey House — Avalon — photo 4"),
    image("main", "05-photo-05.jpg", "A Modern Grey House — Avalon — photo 5"),
    image("main", "06-photo-06.jpg", "A Modern Grey House — Avalon — photo 6"),
    image("main", "07-photo-07.jpg", "A Modern Grey House — Avalon — photo 7"),
    image("main", "08-photo-08.jpg", "A Modern Grey House — Avalon — photo 8"),
    image("s876090", "01-photo-01.jpg", "A Modern Grey House — Avalon — photo 1"),
    image("s876090", "02-photo-02.jpg", "A Modern Grey House — Avalon — photo 2"),
    image("s876090", "03-photo-03.jpg", "A Modern Grey House — Avalon — photo 3"),
    image("s876090", "04-photo-04.jpg", "A Modern Grey House — Avalon — photo 4"),
    image("s876090", "05-photo-05.jpg", "A Modern Grey House — Avalon — photo 5"),
    image("s876090", "06-photo-06.jpg", "A Modern Grey House — Avalon — photo 6"),
    image("s876090", "07-photo-07.jpg", "A Modern Grey House — Avalon — photo 7"),
    image("s876090", "08-photo-08.jpg", "A Modern Grey House — Avalon — photo 8"),
  ],
};
