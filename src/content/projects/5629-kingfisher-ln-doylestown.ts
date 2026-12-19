import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5629-kingfisher-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5629-kingfisher-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5629-kingfisher-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5629-kingfisher-ln-doylestown",
  title: "5629 Kingfisher Ln, Doylestown",
  description:
    "A stone-and-stucco manor in Doylestown with a turret, a lap pool, a loggia and a lower level built for entertaining.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-04-28",
      source: { system: "hdphotohub", siteId: 246681 },
    },
  ],

  address: "5629 Kingfisher Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Grdinich",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big European-style house on open land: an arched oak door under a stone turret, stone fireplaces in the dining and family rooms, a library with built-ins, and outside a long pool, a loggia and a deck. The lower level has a carved bar and a stone wine nook.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone-and-stucco house"),
    image("main", "02-door.jpg", "The arched front door"),
    image("main", "03-pool.jpg", "The pool and terraces"),
    image("main", "04-loggia.jpg", "The covered loggia"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-dining.jpg", "The dining room and stone fireplace"),
    image("main", "07-family-room.jpg", "The family room and stone fireplace"),
    image("main", "08-library.jpg", "The library"),
    image("main", "09-bar.jpg", "The lower-level bar"),
    image("main", "10-primary-bedroom.jpg", "The primary bedroom"),
  ],
};
