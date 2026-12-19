import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/275-woodcock-ln-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/275-woodcock-ln-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/275-woodcock-ln-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "275-woodcock-ln-ambler",
  title: "275 Woodcock Ln, Ambler",
  description:
    "A brick colonial in Ambler with a library, a spiral stair, and a pool and brick terrace in the back garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-11",
      source: { system: "hdphotohub", siteId: 2519817 },
    },
  ],

  address: "275 Woodcock Ln, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The back garden is where this house shines — a freeform pool and spa set in brick terraces — and it is shot from the ground and the air. Inside, the library, a spiral stair up to a loft and a big kitchen are the frames that separate it from other colonials.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick colonial across its lawn"),
    image("main", "02-foyer.jpg", "The foyer and stair"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-library.jpg", "The library"),
    image("main", "05-spiral-stair.jpg", "The spiral stair"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-pool.jpg", "The pool and spa"),
    image("main", "09-aerial.jpg", "The pool from above"),
  ],
};
