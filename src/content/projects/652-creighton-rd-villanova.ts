import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/652-creighton-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/652-creighton-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/652-creighton-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "652-creighton-rd-villanova",
  title: "652 Creighton Rd, Villanova",
  description:
    "A pool house and gardens on Creighton Road in Villanova — a freeform pool, stone terraces and a timber-ceilinged great room.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-26",
      source: { system: "hdphotohub", siteId: 2546416 },
    },
  ],

  address: "652 Creighton Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "This parcel is a pavilion in a garden: a freeform pool, stone terraces stepping down the lawn, and a board-and-batten pool house with a great room under a timber ceiling. It was photographed at dusk as well as by day, because the lighting in the garden is part of the design.",
  ],

  images: [
    image("main", "01-pool-dusk.jpg", "The pool and pool house at dusk"),
    image("main", "02-aerial.jpg", "The pool and gardens from above"),
    image("main", "03-pool.jpg", "The pool and its terrace"),
    image("main", "04-pool-house.jpg", "The pool house"),
    image("main", "05-terrace.jpg", "The terrace and outdoor seating"),
    image("main", "06-entrance.jpg", "The pool house entrance under a pergola"),
    image("main", "07-evening.jpg", "The terraces at dusk"),
    image("main", "08-great-room.jpg", "The great room under its timber ceiling"),
    image("main", "09-kitchen.jpg", "The kitchen and dining table"),
  ],
};
