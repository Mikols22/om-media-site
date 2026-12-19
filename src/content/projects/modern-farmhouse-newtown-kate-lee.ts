import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-farmhouse-newtown-kate-lee";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-farmhouse-newtown-kate-lee/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-farmhouse-newtown-kate-lee.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-farmhouse-newtown-kate-lee",
  title: "A Modern Farmhouse — Newtown (Kate Lee)",
  description:
    "Interiors by Kate Lee Designs in a new modern farmhouse in Newtown — white oak, black steel doors and soft grey.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2021-07-14",
      source: { system: "hdphotohub", siteId: 303526 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Styling photography"],

  credits: [
    {
      name: "Kate Lee",
      role: "Interior Designer",
      company: "Kate Lee Designs",
    },
  ],

  intro: [
    "The house is a white board-and-batten farmhouse with black windows, and the designer carried that contrast inside: black steel glazed doors to the sitting room, a black fireplace wall, white oak floors and soft grey upholstery.",
    "It is a small set, but it covers the house's main rooms and a couple of styled details, shot bright to match the house.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its long porch"),
    image("main", "02-entry.jpg", "The entry and black stair rail"),
    image("main", "03-steel-doors.jpg", "Black steel doors to the sitting room"),
    image("main", "04-sitting-room.jpg", "The sitting room in white"),
    image("main", "05-kitchen.jpg", "The kitchen and island"),
    image("main", "06-styled-board.jpg", "A board with apples on the marble"),
    image("main", "07-family-room.jpg", "The family room and black fireplace wall"),
    image("main", "08-dining.jpg", "The dining table and chandelier"),
    image("main", "09-styled-table.jpg", "A styled tray with hydrangeas"),
  ],
};
