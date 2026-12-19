import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3904-captain-molly-cir-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3904-captain-molly-cir-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3904-captain-molly-cir-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3904-captain-molly-cir-doylestown",
  title: "3904 Captain Molly Cir, Doylestown",
  description:
    "A brick-front townhouse in Doylestown with an open kitchen and dining area and a finished lower level.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-01-13",
      source: { system: "hdphotohub", siteId: 2742207 },
    },
  ],

  address: "3904 Captain Molly Cir, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A straightforward, well-kept townhouse, shot bright and level so the rooms read honestly: the living room, the kitchen opening onto the dining area and patio, the bedrooms, and a finished lower level set up as a home gym.",
  ],

  images: [
    image("main", "01-front.jpg", "The townhouse and its front steps"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-dining.jpg", "The dining area by the patio doors"),
    image("main", "05-office.jpg", "A home office"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-bath.jpg", "A bath"),
    image("main", "08-lower-level.jpg", "The finished lower level"),
    image("main", "09-rear.jpg", "The back of the house"),
  ],
};
