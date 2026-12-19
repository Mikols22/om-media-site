import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3494-limekiln-pike-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3494-limekiln-pike-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3494-limekiln-pike-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3494-limekiln-pike-chalfont",
  title: "3494 Limekiln Pike, Chalfont",
  description:
    "A colonial on acreage in Chalfont — a long tree-lined drive, a beamed family room with a stone fireplace, a cherry kitchen and a pool in the fields.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-04",
      source: { system: "hdphotohub", siteId: 670542 },
    },
  ],

  address: "3494 Limekiln Pike, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big family house set well back from the road at the end of a winding drive. The family room has timber beams and a stone fireplace, the kitchen a wall of stone, and out back there is a covered patio, a pool and open lawn.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its circular drive"),
    image("main", "02-aerial.jpg", "The house, pool and fields from the air"),
    image("main", "03-family-room.jpg", "The beamed family room and stone fireplace"),
    image("main", "04-kitchen.jpg", "The kitchen and island"),
    image("main", "05-kitchen-stone.jpg", "The kitchen's stone wall"),
    image("main", "06-breakfast.jpg", "The breakfast area"),
    image("main", "07-sitting-room.jpg", "A sitting room"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-pool.jpg", "The pool"),
    image("main", "10-covered-patio.jpg", "The covered patio"),
  ],
};
