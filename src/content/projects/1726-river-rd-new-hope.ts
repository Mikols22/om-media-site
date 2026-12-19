import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1726-river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1726-river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1726-river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1726-river-rd-new-hope",
  title: "1726 River Rd, New Hope",
  description:
    "A stone manor above the Delaware near New Hope — gated, with a mahogany library, a two-storey great room, river terraces and a home theatre, shot in winter.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-02-05",
      source: { system: "hdphotohub", siteId: 207803 },
    },
  ],

  address: "1726 River Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A gated stone house on the bluffs over the river, photographed at a snowy dusk and from the drone. Inside, an arched oak door, a mahogany-panelled library, a soaring great room with a curved iron stair, a breakfast room in a glass bay and a blue-walled theatre.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The stone manor at dusk"),
    image("main", "02-gate.jpg", "The gates"),
    image("main", "03-river.jpg", "The Delaware from above"),
    image("main", "04-aerial.jpg", "The house above the river in snow"),
    image("main", "05-door.jpg", "The front door"),
    image("main", "06-library.jpg", "The panelled library"),
    image("main", "07-great-room.jpg", "The great room and its stair"),
    image("main", "08-living-room.jpg", "The living room and fireplace"),
    image("main", "09-breakfast.jpg", "The breakfast room"),
    image("main", "10-theater.jpg", "The home theatre"),
  ],
};
