import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/53-nedsland-ave-titusville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/53-nedsland-ave-titusville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/53-nedsland-ave-titusville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "53-nedsland-ave-titusville",
  title: "53 Nedsland Ave, Titusville",
  description:
    "A blue colonial farmhouse in Titusville near the Delaware, with beamed rooms, two fireplaces and a big yard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-04-01",
      source: { system: "hdphotohub", siteId: 2896688 },
    },
  ],

  address: "53 Nedsland Ave, Titusville, NJ",
  locality: "Titusville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An old house by the river, so the set opens with the setting: the Delaware from the air and the house among its trees and outbuildings. Inside, the original character is what sells it — a walk-in stone hearth, timber beams through the kitchen and the primary bedroom, and bedrooms tucked under the eaves.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house at dusk"),
    image("main", "02-river.jpg", "The Delaware River from above the town"),
    image("main", "03-house.jpg", "The house and its outbuildings"),
    image("main", "04-front-door.jpg", "The red front door"),
    image("main", "05-deck.jpg", "The deck off the back of the house"),
    image("main", "06-family-room.jpg", "The family room around a stone hearth"),
    image("main", "07-kitchen.jpg", "The kitchen under timber beams"),
    image("main", "08-dining.jpg", "The dining room"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom and its fireplace"),
    image("main", "10-loft.jpg", "A bedroom under the eaves"),
    image("main", "11-yard.jpg", "The back yard and play set"),
  ],
};
