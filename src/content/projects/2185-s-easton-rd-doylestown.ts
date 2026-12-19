import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2185-s-easton-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2185-s-easton-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2185-s-easton-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2185-s-easton-rd-doylestown",
  title: "2185 S Easton Rd, Doylestown",
  description:
    "A Mediterranean-style estate in Doylestown — a pool with a pool house, a tennis court, a fountain court and gardens with a gazebo.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-09-23",
      source: { system: "hdphotohub", siteId: 1730293 },
    },
  ],

  address: "2185 S Easton Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Amy Emery",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The grounds are the reason to look: a fountain in front, a pool with an arched pool house, a tennis court, and gardens with a pergola and gazebo, all shown from the ground and the air. Inside, the details — a mosaic floor, carved fireplaces — show the age of the house.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The estate from the air"),
    image("main", "02-overhead.jpg", "The house, pool and court from above"),
    image("main", "03-pool.jpg", "The pool and its terrace"),
    image("main", "04-pool-house.jpg", "The pool house"),
    image("main", "05-tennis.jpg", "The tennis court"),
    image("main", "06-front.jpg", "The house and its fountain"),
    image("main", "07-garden.jpg", "The garden pergola"),
    image("main", "08-gazebo.jpg", "The garden gazebo"),
    image("main", "09-mosaic.jpg", "A mosaic tile floor"),
    image("main", "10-living-room.jpg", "The living room and fireplace"),
  ],
};
