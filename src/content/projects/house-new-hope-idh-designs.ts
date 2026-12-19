import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/house-new-hope-idh-designs";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/house-new-hope-idh-designs/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/house-new-hope-idh-designs.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "house-new-hope-idh-designs",
  title: "A House in New Hope — IDH Designs",
  description:
    "Interiors by IDH Designs in a large New Hope house — a black marble entry, a screening room, an indoor pool and a games room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-02-26",
      source: { system: "hdphotohub", siteId: 1335578 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Interior photography"],

  credits: [
    {
      name: "Donna Hoffman",
      role: "Interior Designer",
      company: "IDH Designs",
    },
  ],

  intro: [
    "The house is large and each room was designed with its own character, so the set is a tour: a black marble entry with a curving stair, a cinema with green swivel seats, a bar, an office in blue, and an indoor pool under a timber roof.",
    "The designer used dark stone and saturated colour against white, which is the hardest thing to photograph cleanly, so the rooms are lit to keep the blacks rich and the blues true. The games room at the end, with its arcade cabinets and gallery-print art, is the fun part.",
  ],

  images: [
    image("main", "01-entry.jpg", "The black marble entry and curving stair"),
    image("main", "02-entry-lounge.jpg", "A lounge off the entry in black and ochre"),
    image("main", "03-cinema.jpg", "The screening room with green swivel chairs"),
    image("main", "04-bar.jpg", "The bar and its stools"),
    image("main", "05-living-room.jpg", "Living room open to the dining room"),
    image("main", "06-office.jpg", "An office in blue built-ins"),
    image("main", "07-study.jpg", "A study with a wall of windows"),
    image("main", "08-bedroom.jpg", "A bedroom in navy and white"),
    image("main", "09-bath.jpg", "A copper soaking tub under a window"),
    image("main", "10-indoor-pool.jpg", "The indoor pool under a timber roof"),
    image("main", "11-games-room.jpg", "The games room with arcade cabinets"),
  ],
};
