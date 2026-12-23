import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-newtown-november-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-newtown-november-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-newtown-november-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-newtown-november-2023",
  title: "A Modern White Farmhouse — Newtown",
  description:
    "Real estate photography of a modern white farmhouse with black windows and a floating staircase in Newtown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-05",
      source: { system: "hdphotohub", siteId: 1198633 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Newtown home in November 2023.",
    "The photos show a white home with dormers and stone walls, crisp white rooms with black-framed windows, a kitchen with dark cabinetry, a floating staircase and doors opening to green lawns.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home with dormers above stone walls"),
    image("main", "02-photo-02.jpg", "Entry with paneled doors and a black-framed window"),
    image("main", "03-photo-03.jpg", "Kitchen with dark cabinetry and a large island"),
    image("main", "04-photo-04.jpg", "Floating staircase beside black-framed windows"),
    image("main", "05-photo-05.jpg", "Room with black-framed doors to the lawn"),
    image("main", "06-photo-06.jpg", "Bright upstairs room with a window"),
    image("main", "07-photo-07.jpg", "Hallway with a window"),
    image("main", "08-photo-08.jpg", "Home with dormers under a blue sky"),
  ],
};
