import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/princeton-charter-club";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/princeton-charter-club/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/princeton-charter-club.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "princeton-charter-club",
  title: "Princeton Charter Club",
  description:
    "The architects' record of the finished work at Charter Club on Prospect Avenue — the stone facade, the stair hall, the new dining room and a terrace full of students.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-04-13",
      source: { system: "hdphotohub", siteId: 2973481 },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["architecture", "commercial", "hospitality"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "Charter Club has stood on Prospect Avenue since 1914, and a building that old gets photographed badly in one particular way: as an empty monument. Beautiful stone, beautiful stair, nobody in it. That is not what the building is for and it is not what an architect wants to show a committee.",
    "So the terrace frames were made at lunchtime with the tables full. The red umbrellas are up, people are eating, and the scale of the place finally reads. Everything else in the set is quieter — the stair hall, the balcony above it, the panelled rooms, the new dining room with its wall of glass — and it can afford to be quiet because the busy frames have already done their job.",
    "The last frame is the dedication paver set into the walk. It names the project and thanks the people who paid for it, which is the part of a renovation that photographs least often and matters most to the client.",
  ],

  images: [
    image("main", "01-facade.jpg", "The stone facade and double stair"),
    image("main", "02-terrace.jpg", "The terrace at lunch, umbrellas up"),
    image("main", "03-aerial.jpg", "The clubhouse and its roofs from above"),
    image("main", "04-stair-hall.jpg", "The main stair hall"),
    image("main", "05-balcony.jpg", "The balcony over the stair"),
    image("main", "06-glass-dining.jpg", "The dining room behind its wall of glass"),
    image("main", "07-dining-room.jpg", "A panelled dining room"),
    image("main", "08-billiards.jpg", "The billiards room"),
    image("main", "09-covered-porch.jpg", "The covered porch and its tables"),
    image("main", "10-dedication.jpg", "The dedication paver set into the walk"),
  ],
};
