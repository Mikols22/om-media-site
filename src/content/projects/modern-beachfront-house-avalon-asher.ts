import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-beachfront-house-avalon-asher";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-beachfront-house-avalon-asher/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-beachfront-house-avalon-asher.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-beachfront-house-avalon-asher",
  title: "A Modern Beachfront House — Avalon",
  description:
    "A modern beachfront house in Avalon by Asher + Slaunwhite — stacked terraces, a floating stair, and the ocean from every level.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-05-01",
      source: { system: "hdphotohub", siteId: 2114522 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["architecture"],
  services: ["Architectural photography", "Twilight photography", "Aerial photography", "Interior photography"],

  credits: [
    {
      name: "Susan Asher",
      role: "Architect",
      company: "Asher + Slaunwhite Architects",
    },
  ],

  intro: [
    "The house is a stack of white volumes stepping back from the beach, each with its own terrace, and it is best understood from two places: the street at twilight with every floor lit, and the air, where the terraces and the roof deck read as one composition against the dunes.",
    "Inside, the architect's move is the stair — open treads and black steel climbing past a wall of painted topographic lines — so it is photographed from the bottom, the top and straight through the treads. The upper floors are shot toward the water, because the view is what the plan was drawn for.",
  ],

  images: [
    image("main", "01-twilight.jpg", "The house at twilight from the street"),
    image("main", "02-twilight-side.jpg", "The house and its terraces at dusk"),
    image("main", "03-aerial.jpg", "The terraces and roof deck from the air"),
    image("main", "04-beach.jpg", "The beach and ocean in front of the house"),
    image("main", "05-stair.jpg", "The open stair over the painted wall"),
    image("main", "06-living-and-stair.jpg", "The living room beside the floating stair"),
    image("main", "07-kitchen.jpg", "The kitchen with red pendants and a blue island"),
    image("main", "08-family-room.jpg", "A family room in teal velvet"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-terrace.jpg", "A terrace over the dunes"),
    image("main", "11-top-floor.jpg", "The top-floor room open on three sides to the view"),
  ],
};
