import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/pools-and-patios-river-valley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/pools-and-patios-river-valley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/pools-and-patios-river-valley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "pools-and-patios-river-valley",
  title: "Pools & Patios — River Valley",
  description:
    "Pools, patios and landscapes built by River Valley — a set of backyard projects photographed from the ground and the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2021-10-21",
      source: { system: "hdphotohub", siteId: 405203 },
    },
  ],

  locality: "Wrightsville, PA",

  industries: ["commercial"],
  services: ["Aerial photography", "Exterior photography"],

  credits: [
    {
      name: "Chris Chwal",
      role: "Builder",
      company: "River Valley",
    },
  ],

  intro: [
    "Pool work is best explained from above: the shape of the pool, how the patio wraps it, where the planting and boulders sit, and how it all relates to the house. Each project here gets an aerial for the plan and a ground frame for how it feels to stand in it.",
    "Shot on clear summer days with the water at its bluest, and with the furniture out, because a buyer is picturing themselves using it.",
  ],

  images: [
    image("main", "01-pool-aerial.jpg", "A pool and house from the air"),
    image("main", "02-pool.jpg", "A rectangular pool and its umbrella"),
    image("main", "03-pool-length.jpg", "Down the length of the pool"),
    image("main", "04-deck.jpg", "A covered deck over the pool"),
    image("main", "05-freeform-aerial.jpg", "A freeform pool from directly above"),
    image("main", "06-stone-steps.jpg", "Stone steps down to the pool"),
    image("main", "07-freeform-pool.jpg", "The freeform pool and the house"),
    image("main", "08-patio.jpg", "A patio and boulder walls"),
    image("main", "09-pool-overhead.jpg", "A pool and patio from above"),
    image("main", "10-pavilion.jpg", "An outdoor kitchen under a pavilion"),
  ],
};
