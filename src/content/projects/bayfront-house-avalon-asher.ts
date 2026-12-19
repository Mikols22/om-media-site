import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bayfront-house-avalon-asher";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bayfront-house-avalon-asher/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bayfront-house-avalon-asher.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bayfront-house-avalon-asher",
  title: "A Bayfront House — Avalon",
  description:
    "A bayfront house in Avalon by Asher + Slaunwhite — cedar and shingle, deep porches over the docks, and a stair wrapped in cable rail.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-09-04",
      source: { system: "hdphotohub", siteId: 1708279 },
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
    "On the bay side of the island the view is boats and marsh rather than surf, and this house is built around its docks: porches on every level, a pool deck at the water, a covered swing facing the marina. The exteriors are shot from the street and from the water so both faces of the house are clear.",
    "Inside, the architect's detailing is warm and plain — white shiplap, oak trim and treads, a cable rail that keeps the stairwell open — and the rooms are photographed toward the windows so the bay is always in frame.",
  ],

  images: [
    image("main", "01-front.jpg", "The house from the street under a clear sky"),
    image("main", "02-pool-terrace.jpg", "The pool terrace and house from the bay side"),
    image("main", "03-docks.jpg", "The house and its docks from the water"),
    image("main", "04-side.jpg", "The house and its landscaped side yard"),
    image("main", "05-front-door.jpg", "The glass front door in a cedar-lined entry"),
    image("main", "06-mudroom.jpg", "A mudroom bench under a citrus-print wall"),
    image("main", "07-stair.jpg", "The stair and its cable rail"),
    image("main", "08-dining.jpg", "Dining room by a wall of windows"),
    image("main", "09-living-room.jpg", "Living room facing the bay"),
    image("main", "10-porch-swing.jpg", "A porch swing over the marina"),
    image("main", "11-pool-deck.jpg", "The pool deck beside the boats"),
  ],
};
