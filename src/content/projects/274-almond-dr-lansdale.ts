import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/274-almond-dr-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/274-almond-dr-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/274-almond-dr-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "274-almond-dr-lansdale",
  title: "274 Almond Dr, Lansdale",
  description:
    "An end-unit townhouse in Lansdale — an open kitchen and dining floor, a tray-ceilinged primary bedroom, and a deck over the garage.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-07-12",
      source: { system: "hdphotohub", siteId: 658086 },
    },
  ],

  address: "274 Almond Dr, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "An end unit is worth more than the units beside it, so the exteriors make the most of the corner: the brick front with its standing-seam canopy, the side elevation with its extra windows, and the back with the deck over the garage.",
    "Inside, the main floor runs front to back, so the kitchen, dining and living rooms are shot down its length to show it as one space, and the rooms upstairs are kept plain and level.",
  ],

  images: [
    image("main", "01-front.jpg", "The end-unit front in brick and siding"),
    image("main", "02-row.jpg", "The row from the corner"),
    image("main", "03-front-door.jpg", "The front door under a metal canopy"),
    image("main", "04-kitchen-and-dining.jpg", "Kitchen and dining room down the length of the main floor"),
    image("main", "05-kitchen.jpg", "Kitchen island with granite counters and metal stools"),
    image("main", "06-dining-detail.jpg", "A bar cabinet beside the dining table"),
    image("main", "07-living-room.jpg", "Living room with a sectional sofa"),
    image("main", "08-living-to-kitchen.jpg", "The living room looking through to the kitchen"),
    image("main", "09-primary-bedroom.jpg", "Primary bedroom under a tray ceiling"),
    image("main", "10-bath.jpg", "Double vanity between two windows"),
    image("main", "11-deck.jpg", "The deck under a market umbrella"),
    image("main", "12-rear.jpg", "The back of the house and the deck over the garage"),
  ],
};
