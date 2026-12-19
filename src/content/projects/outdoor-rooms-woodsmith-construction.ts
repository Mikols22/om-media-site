import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/outdoor-rooms-woodsmith-construction";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/outdoor-rooms-woodsmith-construction/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/outdoor-rooms-woodsmith-construction.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "outdoor-rooms-woodsmith-construction",
  title: "Outdoor Rooms — Woodsmith Construction",
  description:
    "Screened porches, pool pavilions and covered decks built by Woodsmith Construction across Bucks County.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-06-07",
      source: { system: "hdphotohub", siteId: 2287135 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Exterior photography"],

  credits: [
    {
      name: "Woodsmith Construction",
      role: "Builder",
    },
  ],

  intro: [
    "Outdoor rooms are sold on two things: how they sit against the house, and what it feels like to be inside them. So each structure is shot both ways — from the lawn to show the roofline tying into the house, and from inside to show the ceiling, the light and the view out.",
    "The cedar ceilings are the builder's signature and are lit and exposed to keep their colour, especially in the screened porch where the string lights make them glow.",
  ],

  images: [
    image("main", "01-screened-porch.jpg", "A screened porch added to the back of a house"),
    image("main", "02-porch-interior.jpg", "Inside the screened porch under string lights"),
    image("main", "03-porch-view.jpg", "The porch looking out over the lawn"),
    image("main", "04-cedar-ceiling.jpg", "The cedar ceiling and its trusses"),
    image("main", "05-pavilion.jpg", "A pool pavilion beside a spa"),
    image("main", "06-pool-and-pavilion.jpg", "The pool, spa and pavilion"),
    image("main", "07-pavilion-interior.jpg", "Outdoor kitchen and seating under the pavilion"),
    image("main", "08-covered-deck.jpg", "A covered deck with ceiling fans"),
    image("main", "09-covered-deck-wide.jpg", "The covered deck and its furniture"),
    image("main", "10-covered-deck-exterior.jpg", "The covered deck from the lawn"),
  ],
};
