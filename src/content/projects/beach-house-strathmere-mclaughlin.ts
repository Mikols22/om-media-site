import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beach-house-strathmere-mclaughlin";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beach-house-strathmere-mclaughlin/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beach-house-strathmere-mclaughlin.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbto9x017q3mnpm0kku6xb. */
export const project: Project = {
  slug: "beach-house-strathmere-mclaughlin",
  title: "Beach House — McLaughlin Construction",
  description:
    "A modern beach house in Strathmere photographed for the builder — cedar and white, teal tile, and a wall built for surfboards.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-10-07",
      source: { system: "crm", projectId: "cmnnbto9x017q3mnpm0kku6xb" },
    },
  ],

  locality: "Strathmere, NJ",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "McLaughlin Construction",
      role: "Builder",
    },
    {
      name: "Susan Asher",
      role: "Architect",
      company: "Asher + Slaunwhite Architects",
    },
  ],

  intro: [
    "Built on a narrow shore lot and stacked upward to get the view, which it does: by the top deck you are looking down the beach in both directions.",
    "The palette is cedar, white and a teal tile that runs through the kitchen and baths. The surfboard wall in the lower level is the frame that gives the house away — it was designed for a family who are in the water.",
  ],

  images: [
    image("main", "01-street-elevation.jpg", "The modern cedar and white elevation from the street"),
    image("main", "02-deck-ocean.jpg", "Deck looking out over the dunes to the ocean"),
    image("main", "03-rooftop-deck.jpg", "The rooftop deck looking along the beach"),
    image("main", "04-kitchen-teal.jpg", "Kitchen with a teal tile splashback and walnut cabinetry"),
    image("main", "05-kitchen-vaulted.jpg", "The kitchen island below a vaulted white ceiling"),
    image("main", "06-living-fireplace.jpg", "Living room with a linear fireplace and ocean through the windows"),
    image("main", "07-dining-teal-chairs.jpg", "Dining table with teal chairs under a white vaulted ceiling"),
    image("main", "08-surfboard-wall.jpg", "A rack wall stacked with surfboards in the lower level"),
    image("main", "09-primary-bedroom.jpg", "Primary bedroom with ocean light through the windows"),
    image("main", "10-bath-reclaimed.jpg", "Bathroom with a reclaimed timber vanity and teal tile"),
  ],
};
