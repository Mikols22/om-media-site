import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-s-main-st-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-s-main-st-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-s-main-st-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-s-main-st-stockton",
  title: "3 S Main St, Stockton",
  description:
    "A village house on Main Street in Stockton with a converted stone barn behind it — original rooms and a timber-and-stone studio space.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-09-17",
      source: { system: "hdphotohub", siteId: 745922 },
    },
  ],

  address: "3 S Main St, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Two buildings in one listing: a 19th-century village house with original woodwork and colourful rooms, and behind it a stone barn converted into an open studio with timber posts and a wall of glass.",
  ],

  images: [
    image("main", "01-front.jpg", "The house on Main Street"),
    image("main", "02-stone-building.jpg", "The stone outbuilding"),
    image("main", "03-garden.jpg", "The garden behind the house"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-parlour.jpg", "The front parlour"),
    image("main", "06-bay-room.jpg", "A room with a bay window"),
    image("main", "07-barn-room.jpg", "The converted stone barn"),
    image("main", "08-barn-loft.jpg", "The barn's loft and windows"),
    image("main", "09-rear.jpg", "The stone barn from the garden"),
  ],
};
