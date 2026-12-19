import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/543-beaver-rd-glenside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/543-beaver-rd-glenside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/543-beaver-rd-glenside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "543-beaver-rd-glenside",
  title: "543 Beaver Rd, Glenside",
  description:
    "A cape cod in Glenside with an updated kitchen, a finished lower level, bedrooms under the eaves and a patio garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-05-12",
      source: { system: "hdphotohub", siteId: 2193050 },
    },
  ],

  address: "543 Beaver Rd, Glenside, PA",
  locality: "Glenside, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A well-loved cape on a leafy street, shown warm and lived-in: a living room around the fireplace, an updated white kitchen, bedrooms under the eaves, and a patio garden behind a fence.",
  ],

  images: [
    image("main", "01-front.jpg", "The cape cod and its front garden"),
    image("main", "02-living-room.jpg", "The living room and fireplace"),
    image("main", "03-dining.jpg", "The dining nook"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-lower-level.jpg", "The finished lower level"),
    image("main", "07-bedroom.jpg", "A bedroom under the eaves"),
    image("main", "08-patio.jpg", "The patio"),
    image("main", "09-rear.jpg", "The back of the house"),
  ],
};
