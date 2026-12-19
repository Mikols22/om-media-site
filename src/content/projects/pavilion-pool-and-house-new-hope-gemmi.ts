import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/pavilion-pool-and-house-new-hope-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/pavilion-pool-and-house-new-hope-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/pavilion-pool-and-house-new-hope-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "pavilion-pool-and-house-new-hope-gemmi",
  title: "Pavilion, Pool & House — New Hope",
  description:
    "A Gemmi Construction estate project in New Hope — a steel and cedar pool pavilion, a pool house, a tennis court, and the house behind them.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-03-29",
      source: { system: "hdphotohub", siteId: 892344 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography", "Exterior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "The outdoor work is the headline: a modern pavilion in black steel and cedar with curtains and an outdoor kitchen, a small pool house, a freeform pool and spa, and a tennis court beyond. It was shot in spring with the tulips up, which is when a garden like this looks its most designed.",
    "The house was renovated at the same time, and the interiors — a white kitchen, a stair with iron balusters, a music room in patterned paper — are photographed to show the same builder carried the finish through inside.",
  ],

  images: [
    image("main", "01-pavilion-and-pool.jpg", "The pavilion and pool"),
    image("main", "02-pool.jpg", "The pool and spa"),
    image("main", "03-pavilion-interior.jpg", "Inside the pavilion and its outdoor kitchen"),
    image("main", "04-pavilion.jpg", "The steel and cedar pavilion"),
    image("main", "05-pool-house.jpg", "The pool house beside the pool"),
    image("main", "06-tulips.jpg", "The pavilion behind a bed of tulips"),
    image("main", "07-tennis.jpg", "The tennis court and the house"),
    image("main", "08-kitchen.jpg", "The white kitchen and island"),
    image("main", "09-stair.jpg", "The stair with iron balusters"),
    image("main", "10-music-room.jpg", "A music room in patterned wallpaper"),
    image("main", "11-house.jpg", "The house from the drive"),
  ],
};
