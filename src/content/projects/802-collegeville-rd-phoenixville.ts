import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/802-collegeville-rd-phoenixville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/802-collegeville-rd-phoenixville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/802-collegeville-rd-phoenixville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "802-collegeville-rd-phoenixville",
  title: "802 Collegeville Rd, Phoenixville",
  description:
    "A newly renovated farmhouse in Phoenixville — an open main floor, a new kitchen with a stone fireplace, and bedrooms under the eaves.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-23",
      source: { system: "hdphotohub", siteId: 2309212 },
    },
  ],

  address: "802 Collegeville Rd, Phoenixville, PA",
  locality: "Phoenixville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A farmhouse taken back to the studs and rebuilt, photographed empty so the new work shows: an open main floor, a white kitchen beside the original stone fireplace, new baths and bedrooms tucked under the roof.",
  ],

  images: [
    image("main", "01-front.jpg", "The renovated farmhouse"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-living-room.jpg", "The open living area"),
    image("main", "04-kitchen.jpg", "The new kitchen"),
    image("main", "05-fireplace.jpg", "The kitchen's stone fireplace"),
    image("main", "06-bath.jpg", "A new bath"),
    image("main", "07-bedroom.jpg", "A bedroom"),
    image("main", "08-attic-bedroom.jpg", "A bedroom under the eaves"),
    image("main", "09-deck.jpg", "The deck"),
    image("main", "10-rear.jpg", "The house across its lawn"),
  ],
};
