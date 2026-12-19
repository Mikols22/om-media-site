import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lower-level-flemington-kate-lee";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lower-level-flemington-kate-lee/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lower-level-flemington-kate-lee.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "lower-level-flemington-kate-lee",
  title: "A Designed Lower Level — Flemington",
  description:
    "A lower level in Flemington by Kate Lee Designs — a bar, a glass wine room, a cigar lounge in black and gold, and a marble bath.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-04-29",
      source: { system: "hdphotohub", siteId: 2090055 },
    },
  ],

  locality: "Flemington, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "Kate Lee",
      role: "Interior Designer",
      company: "Kate Lee Designs",
    },
  ],

  intro: [
    "This basement is a run of rooms built for entertaining, each with its own mood: a billiards room in charcoal panelling, a long bar backlit under bottles, a glass-walled wine room, and a dark lounge in patterned tile and leather. The set moves through them in the order a guest would.",
    "Dark rooms like these are lit for the photographs one at a time so the black finishes keep their texture, and the bath at the end — gold fittings on cream marble — is the bright counterpoint.",
  ],

  images: [
    image("main", "01-billiards.jpg", "The billiards room in charcoal panelling"),
    image("main", "02-bar.jpg", "The bar and its stools under a lit ceiling"),
    image("main", "03-bottles.jpg", "Bottles on the mirrored back bar"),
    image("main", "04-bar-pendants.jpg", "Crystal pendants over the bar counter"),
    image("main", "05-wine-room.jpg", "The glass-walled wine room"),
    image("main", "06-wine-wall.jpg", "Wine bottles racked on the wall"),
    image("main", "07-lounge.jpg", "A lounge in black and gold with a leather sofa"),
    image("main", "08-family-room.jpg", "A family room around the fireplace"),
    image("main", "09-bath.jpg", "The bath in cream marble"),
    image("main", "10-bath-detail.jpg", "Bottles on a marble shelf beside gold fittings"),
  ],
};
