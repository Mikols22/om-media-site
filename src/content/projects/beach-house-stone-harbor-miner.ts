import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beach-house-stone-harbor-miner";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beach-house-stone-harbor-miner/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beach-house-stone-harbor-miner.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beach-house-stone-harbor-miner",
  title: "A Beach House — Stone Harbor",
  description:
    "A beach house in Stone Harbor by D.L. Miner Construction — bunk rooms, a white kitchen and timber shelving.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-04",
      source: { system: "hdphotohub", siteId: 563735 },
    },
  ],

  locality: "Stone Harbor, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
  ],

  intro: [
    "A family shore house built to sleep a crowd: bunk rooms, a laundry with open shelves and a bright kitchen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Beach House — Stone Harbor — photo 1"),
    image("main", "02-photo-02.jpg", "A Beach House — Stone Harbor — photo 2"),
    image("main", "03-photo-03.jpg", "A Beach House — Stone Harbor — photo 3"),
    image("main", "04-photo-04.jpg", "A Beach House — Stone Harbor — photo 4"),
    image("main", "05-photo-05.jpg", "A Beach House — Stone Harbor — photo 5"),
    image("main", "06-photo-06.jpg", "A Beach House — Stone Harbor — photo 6"),
    image("main", "07-photo-07.jpg", "A Beach House — Stone Harbor — photo 7"),
    image("main", "08-photo-08.jpg", "A Beach House — Stone Harbor — photo 8"),
  ],
};
