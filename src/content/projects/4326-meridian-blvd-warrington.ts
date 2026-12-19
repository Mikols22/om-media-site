import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4326-meridian-blvd-warrington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4326-meridian-blvd-warrington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4326-meridian-blvd-warrington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4326-meridian-blvd-warrington",
  title: "4326 Meridian Blvd, Warrington",
  description:
    "A condo in a Warrington community with a fireplace, a renovated kitchen and a balcony, plus a clubhouse, pool and fitness centre.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-05-21",
      source: { system: "hdphotohub", siteId: 1438650 },
    },
  ],

  address: "4326 Meridian Blvd, Warrington, PA",
  locality: "Warrington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gwen Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An easy, single-level condo with a renovated white kitchen, a fireplace, and a balcony over the green. The community's clubhouse, pool and fitness centre, and the gazebo by the pond, are part of what's on offer.",
  ],

  images: [
    image("main", "01-building.jpg", "The building and its gardens"),
    image("main", "02-gazebo.jpg", "The gazebo by the pond"),
    image("main", "03-living-room.jpg", "The living room and fireplace"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-balcony.jpg", "The balcony"),
    image("main", "08-clubhouse.jpg", "The clubhouse"),
    image("main", "09-pool.jpg", "The community pool"),
  ],
};
