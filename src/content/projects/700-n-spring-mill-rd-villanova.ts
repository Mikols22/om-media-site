import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/700-n-spring-mill-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/700-n-spring-mill-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/700-n-spring-mill-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "700-n-spring-mill-rd-villanova",
  title: "700 N Spring Mill Rd, Villanova",
  description:
    "A Tudor mansion in Villanova with panelled rooms, decorative plaster ceilings, an indoor pool, a theatre, a billiards room and a wine cellar.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-01-14",
      source: { system: "hdphotohub", siteId: 1918751 },
    },
  ],

  address: "700 N Spring Mill Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house of real grandeur, photographed for its rooms: a marble hall with a carved stair, plaster ceilings in the living and dining rooms, a panelled library, an indoor pool, a green marble bath, and a lower level with a theatre, billiards and a wine cellar.",
  ],

  images: [
    image("main", "01-hall.jpg", "The grand hall and stair"),
    image("main", "02-dining.jpg", "The dining room"),
    image("main", "03-living-room.jpg", "The living room under its ceiling"),
    image("main", "04-library.jpg", "The library"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-indoor-pool.jpg", "The indoor pool"),
    image("main", "07-bath.jpg", "The green marble bath"),
    image("main", "08-theater.jpg", "The home theatre"),
    image("main", "09-billiards.jpg", "The billiards room"),
    image("main", "10-wine-cellar.jpg", "The wine cellar"),
  ],
};
