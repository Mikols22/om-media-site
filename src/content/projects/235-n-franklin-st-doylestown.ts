import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/235-n-franklin-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/235-n-franklin-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/235-n-franklin-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "235-n-franklin-st-doylestown",
  title: "235 N Franklin St, Doylestown",
  description:
    "A ranch house in Doylestown borough with an updated kitchen, a sunroom, and a garden with an outdoor stone fireplace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-08-04",
      source: { system: "hdphotohub", siteId: 2430809 },
    },
  ],

  address: "235 N Franklin St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gwen Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A single-storey house in town with a garden that has been loved: a patio, an outdoor stone fireplace and mature planting. Inside, an open kitchen and dining area and a sunroom.",
  ],

  images: [
    image("main", "01-front.jpg", "The ranch house and its garden"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-kitchen.jpg", "The kitchen and dining area"),
    image("main", "04-sunroom.jpg", "The sunroom"),
    image("main", "05-bedroom.jpg", "The primary bedroom"),
    image("main", "06-patio.jpg", "The patio"),
    image("main", "07-fireplace.jpg", "The outdoor stone fireplace"),
    image("main", "08-garden.jpg", "The back garden"),
  ],
};
