import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/courtyard-pool-house-avalon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/courtyard-pool-house-avalon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/courtyard-pool-house-avalon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbuy8m039f3mnpz2265c41. */
export const project: Project = {
  slug: "courtyard-pool-house-avalon",
  title: "A Courtyard Pool House — Avalon",
  description:
    "A modern shore house in Avalon with a pool in the middle of it — twilight elevations and aerials over the whole block.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-05-28",
      source: { system: "crm", projectId: "cmnnbuy8m039f3mnpz2265c41" },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["architecture", "interior-design"],
  services: ["Architectural photography", "Twilight photography", "Aerial photography"],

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
    "White brick, standing seam and black glass, built around a courtyard pool. From the street it reads as a wall; from the air you can see the whole plan open up around the water.",
    "Shot at dusk and from above because both are needed: the twilight frames give the house its colour, and the overhead gives the layout. A shore house this tightly planned cannot be explained from the pavement.",
  ],

  images: [
    image("main", "01-twilight-front.jpg", "The white brick front elevation at dusk with the garage bays lit"),
    image("main", "02-twilight-pool.jpg", "The rear of the house at twilight with the pool lit blue below"),
    image("main", "03-aerial-overhead.jpg", "Straight-down aerial showing the house wrapped around the courtyard pool"),
    image("main", "04-aerial-dusk.jpg", "Aerial at dusk, the lit pool and terraces against the dark block"),
    image("main", "05-pool-dining.jpg", "The pool with a dining table and loungers along the terrace"),
    image("main", "06-pool-upper-deck.jpg", "The pool seen from the upper deck looking down into the courtyard"),
    image("main", "07-living-vaulted.jpg", "Living room under a vaulted timber ceiling with a marlin mounted above"),
    image("main", "08-courtyard.jpg", "Looking across the courtyard into the house through sliding glass"),
    image("main", "09-blue-doors.jpg", "Pale blue garage doors in white brick with hydrangeas either side"),
    image("main", "10-pool-spa.jpg", "The pool and spa with clipped hedging along the boundary"),
  ],
};
