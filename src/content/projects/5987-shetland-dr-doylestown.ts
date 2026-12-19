import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5987-shetland-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5987-shetland-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5987-shetland-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5987-shetland-dr-doylestown",
  title: "5987 Shetland Dr, Doylestown",
  description:
    "A large colonial on a Doylestown estate with formal box gardens, a crystal-lit living room, a garden room and a pool with a pool house.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-07-30",
      source: { system: "hdphotohub", siteId: 329238 },
    },
  ],

  address: "5987 Shetland Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Georgi Sensing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A grand, traditionally decorated house approached through clipped box parterres and an iron arbour. Inside, columned rooms under crystal chandeliers, a cherry kitchen and an octagonal garden room; outside, a pool, pergola and pool house in mature gardens.",
  ],

  images: [
    image("main", "01-gardens.jpg", "The formal gardens and drive"),
    image("main", "02-arbor.jpg", "The arbour and front door"),
    image("main", "03-foyer.jpg", "The foyer"),
    image("main", "04-living-room.jpg", "The living room and its columns"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-garden-room.jpg", "The garden room"),
    image("main", "08-pool.jpg", "The pool and pergola"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-pool-house.jpg", "The pool house"),
  ],
};
