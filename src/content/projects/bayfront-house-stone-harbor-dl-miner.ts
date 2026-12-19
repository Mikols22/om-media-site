import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bayfront-house-stone-harbor-dl-miner";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bayfront-house-stone-harbor-dl-miner/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bayfront-house-stone-harbor-dl-miner.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bayfront-house-stone-harbor-dl-miner",
  title: "A Bayfront House — Stone Harbor (D.L. Miner)",
  description:
    "A D.L. Miner Construction house on the bay in Stone Harbor — layered porches, a pool on the water, and a stair that winds up three floors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-09-29",
      source: { system: "hdphotohub", siteId: 746515 },
    },
  ],

  locality: "Stone Harbor, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
  ],

  intro: [
    "The builder's work shows best in the parts a buyer walks through: an arched red front door, a stair that coils up three storeys, panelled built-ins and a kitchen in navy and white. The stair is photographed straight up its well, because no other angle shows it.",
    "The back of the house opens onto the bay, with a pool deck at the water and a screened porch above it, shot on a clear day with the marsh behind.",
  ],

  images: [
    image("main", "01-front.jpg", "The house from the street"),
    image("main", "02-front-door.jpg", "The arched red front door"),
    image("main", "03-pool.jpg", "The pool deck over the bay"),
    image("main", "04-stair.jpg", "The stair from below"),
    image("main", "05-family-room.jpg", "Family room facing the water"),
    image("main", "06-porch.jpg", "The screened porch over the bay"),
    image("main", "07-kitchen.jpg", "The kitchen in white and navy"),
    image("main", "08-bunk-room.jpg", "A bunk room in navy"),
    image("main", "09-bath.jpg", "A double vanity in white marble"),
    image("main", "10-roof-deck.jpg", "The roof deck over the marsh"),
  ],
};
