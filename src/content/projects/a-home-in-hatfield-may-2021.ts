import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-hatfield-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-hatfield-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-hatfield-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-hatfield-may-2021",
  title: "A Modern Farmhouse with a Stone Bar — Hatfield",
  description:
    "Photography of a modern farmhouse with a stone-walled bar, white kitchen and serene primary bedroom in Hatfield, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-20",
      source: { system: "hdphotohub", siteId: 276612 },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Hatfield home in May 2021.",
    "A sliding barn door in the mudroom, a stone-walled bar with pendant lights, a white kitchen with a professional-style range and a broad back lawn stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Mudroom with a sliding barn door and slate floor"),
    image("main", "02-photo-02.jpg", "Dining area with a lantern light and white trim"),
    image("main", "03-photo-03.jpg", "Hallway opening to a sitting room"),
    image("main", "04-photo-04.jpg", "Primary bedroom with a tufted bench and neutral bedding"),
    image("main", "05-photo-05.jpg", "Bar with a stone wall, pendant lights and black stools"),
    image("main", "06-photo-06.jpg", "Shingled outbuilding with a white door"),
    image("main", "07-photo-07.jpg", "White kitchen with a professional-style range and hood"),
    image("main", "08-photo-08.jpg", "Rear of the farmhouse with a cupola and green lawn"),
  ],
};
