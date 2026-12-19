import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/549-theodore-cir-harleysville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/549-theodore-cir-harleysville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/549-theodore-cir-harleysville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "549-theodore-cir-harleysville",
  title: "549 Theodore Cir, Harleysville",
  description:
    "A stone-front colonial in Harleysville with a resort back yard — a freeform pool and spa, a rock waterfall, a pergola and an outdoor kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-13",
      source: { system: "hdphotohub", siteId: 1172882 },
    },
  ],

  address: "549 Theodore Cir, Harleysville, PA",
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
    "This listing was built around the yard: a freeform pool with a spa and a rock waterfall, a pergola over the deck, an outdoor kitchen and a fenced lawn backing onto fields. The aerials show it all in its rural setting.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone-front colonial"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-aerial.jpg", "The house in the fields from the air"),
    image("main", "04-deck.jpg", "The deck"),
    image("main", "05-pergola.jpg", "The pergola and outdoor kitchen"),
    image("main", "06-pool.jpg", "The pool and spa"),
    image("main", "07-waterfall.jpg", "The rock waterfall into the pool"),
    image("main", "08-pool-aerial.jpg", "The pool and yard from above"),
    image("main", "09-countryside.jpg", "The countryside around the house"),
  ],
};
