import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beach-house-avalon-miner";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beach-house-avalon-miner/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beach-house-avalon-miner.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beach-house-avalon-miner",
  title: "A Beach House — Avalon",
  description:
    "A beach house in Avalon by D.L. Miner Construction — a sculptural stair, a white kitchen and calm bedrooms.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-04",
      source: { system: "hdphotohub", siteId: 563724 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
  ],

  intro: [
    "The stair is the centrepiece, seen from below as a spiral of white treads; the rest of the house is quiet and light.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Beach House — Avalon — photo 1"),
    image("main", "02-photo-02.jpg", "A Beach House — Avalon — photo 2"),
    image("main", "03-photo-03.jpg", "A Beach House — Avalon — photo 3"),
    image("main", "04-photo-04.jpg", "A Beach House — Avalon — photo 4"),
    image("main", "05-photo-05.jpg", "A Beach House — Avalon — photo 5"),
    image("main", "06-photo-06.jpg", "A Beach House — Avalon — photo 6"),
    image("main", "07-photo-07.jpg", "A Beach House — Avalon — photo 7"),
    image("main", "08-photo-08.jpg", "A Beach House — Avalon — photo 8"),
  ],
};
