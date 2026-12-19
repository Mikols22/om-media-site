import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9410-meadowbrook-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9410-meadowbrook-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9410-meadowbrook-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9410-meadowbrook-ave-philadelphia",
  title: "9410 Meadowbrook Ave, Philadelphia",
  description:
    "A brick Dutch colonial in Chestnut Hill with an arched loggia, a pool, and formal boxwood gardens, shot in autumn and spring.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-10-10",
      source: { system: "hdphotohub", siteId: 1773957 },
    },
  ],

  address: "9410 Meadowbrook Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "This one is all about the grounds — boxwood parterres, stone steps, a pool set into the garden and an arched brick loggia — shot first in autumn and again from the air when the magnolias bloomed.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick house in autumn"),
    image("main", "02-arches.jpg", "The arched loggia"),
    image("main", "03-garden.jpg", "The formal gardens"),
    image("main", "04-pool-garden.jpg", "The pool and the gardens"),
    image("main", "05-pool.jpg", "The pool"),
    image("main", "06-aerial-spring.jpg", "The house in spring from the air"),
    image("main", "07-magnolia.jpg", "The house behind a magnolia in bloom"),
    image("main", "08-overhead.jpg", "The pool and gardens from above"),
  ],
};
