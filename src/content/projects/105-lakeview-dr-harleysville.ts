import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/105-lakeview-dr-harleysville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/105-lakeview-dr-harleysville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/105-lakeview-dr-harleysville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "105-lakeview-dr-harleysville",
  title: "105 Lakeview Dr, Harleysville",
  description:
    "A house on a private pond in Harleysville — a stone great room, a skylit family room, decks over the water and a pool with a spa.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-05-19",
      source: { system: "hdphotohub", siteId: 267219 },
    },
  ],

  address: "105 Lakeview Dr, Harleysville, PA",
  locality: "Harleysville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A large house built to face its pond: a stone fireplace rising through the great room, a skylit family room and kitchen, a wide deck over the water, and a pool and spa at the water's edge. Shot from the drone and the terraces.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house, pool and pond from the air"),
    image("main", "02-front.jpg", "The stone entrance"),
    image("main", "03-pool.jpg", "The pool and the pond"),
    image("main", "04-great-room.jpg", "The great room and stone fireplace"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-family-room.jpg", "The skylit family room"),
    image("main", "07-deck.jpg", "The deck over the water"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-spa.jpg", "The pool and spa"),
    image("main", "10-pond.jpg", "The pond and its fountain"),
  ],
};
