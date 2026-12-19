import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2775-river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2775-river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2775-river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2775-river-rd-new-hope",
  title: "2775 River Rd, New Hope",
  description:
    "A modern farmhouse in New Hope with a glass atrium, a floating stair, a stone cottage and acres of lawn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-05-23",
      source: { system: "hdphotohub", siteId: 1495427 },
    },
  ],

  address: "2775 River Rd, New Hope, PA",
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
    "A crisp modern farmhouse — white stucco, black metal roofs and a glass atrium at its centre — photographed at dusk with the atrium lit. Inside, a floating stair and a loft, and outside an old stone cottage on the property and lawns running to the trees.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The modern farmhouse at dusk"),
    image("main", "02-aerial.jpg", "The house on its land from the air"),
    image("main", "03-stair.jpg", "The floating stair"),
    image("main", "04-loft.jpg", "The loft over the stair"),
    image("main", "05-family-room.jpg", "The family room under the eaves"),
    image("main", "06-glass-atrium.jpg", "The glass atrium"),
    image("main", "07-living-room.jpg", "The living room"),
    image("main", "08-stone-cottage.jpg", "The stone cottage on the property"),
    image("main", "09-rear.jpg", "The back of the house over the lawn"),
    image("main", "10-bath.jpg", "The primary bath"),
  ],
};
