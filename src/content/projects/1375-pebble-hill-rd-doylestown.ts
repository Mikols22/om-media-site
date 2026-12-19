import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1375-pebble-hill-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1375-pebble-hill-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1375-pebble-hill-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1375-pebble-hill-rd-doylestown",
  title: "1375 Pebble Hill Rd, Doylestown",
  description:
    "A new modern house on a hilltop in Doylestown — white cubes with wood accents, a floating stair, a sauna and an infinity-edge pool over the fields.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-09-08",
      source: { system: "hdphotohub", siteId: 745874 },
    },
  ],

  address: "1375 Pebble Hill Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Mary Ellen O'Brien",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A rare piece of modern architecture in the countryside: white boxes stacked on a hilltop with wood-clad openings, a floating stair, a sauna, and a long pool looking out over open farmland. Shot at sunset from the air and by day.",
  ],

  images: [
    image("main", "01-aerial-dusk.jpg", "The modern house and pool at dusk"),
    image("main", "02-aerial.jpg", "The house on its hill from the air"),
    image("main", "03-pool.jpg", "The house and pool"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-dining.jpg", "The dining area"),
    image("main", "06-stair.jpg", "The floating stair"),
    image("main", "07-living-room.jpg", "The living room"),
    image("main", "08-sauna.jpg", "The sauna"),
    image("main", "09-pool-view.jpg", "The pool and the fields"),
    image("main", "10-terrace.jpg", "The terrace and the view"),
  ],
};
