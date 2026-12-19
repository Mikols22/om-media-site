import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1179-colts-ln-morrisville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1179-colts-ln-morrisville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1179-colts-ln-morrisville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1179-colts-ln-morrisville",
  title: "1179 Colts Ln, Morrisville",
  description:
    "A colonial in Morrisville with a resort back yard — a freeform pool and spa, a pavilion with an outdoor kitchen and fireplace, and a renovated kitchen inside.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-07-21",
      source: { system: "hdphotohub", siteId: 2397207 },
    },
  ],

  address: "1179 Colts Ln, Morrisville, PA",
  locality: "Morrisville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The yard is the reason to look: a freeform pool and spa among clipped hedges and umbrellas, and a pavilion with its own kitchen and fireplace, shown from the ground and straight down from the air. Inside, a renovated kitchen in grey and marble and a family room with a stone fireplace.",
  ],

  images: [
    image("main", "01-front.jpg", "The house across its lawn"),
    image("main", "02-aerial.jpg", "The house and pool from the air"),
    image("main", "03-office.jpg", "The panelled study"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-kitchen.jpg", "The kitchen and its marble island"),
    image("main", "06-family-room.jpg", "The family room and stone fireplace"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-pool.jpg", "The pool and spa"),
    image("main", "09-pavilion.jpg", "The pavilion and outdoor kitchen"),
    image("main", "10-pool-overhead.jpg", "The pool from directly above"),
  ],
};
