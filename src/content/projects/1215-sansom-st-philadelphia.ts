import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1215-sansom-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1215-sansom-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1215-sansom-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1215-sansom-st-philadelphia",
  title: "1215 Sansom St, Philadelphia",
  description:
    "A loft apartment in Center City — exposed ductwork, black and white finishes, an open kitchen and marble baths.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-02-28",
      source: { system: "hdphotohub", siteId: 2018381 },
    },
  ],

  address: "1215 Sansom St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ido Zaken",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A converted loft with an industrial ceiling left exposed and the rest finished in black, white and marble. The living space is one long room with the kitchen at the end, and each bedroom has its own marble bath.",
  ],

  images: [
    image("main", "01-living-room.jpg", "The living room under exposed ductwork"),
    image("main", "02-lounge.jpg", "The lounge and its art wall"),
    image("main", "03-dining.jpg", "The dining table and patterned screen"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-bath.jpg", "A marble bath"),
    image("main", "06-bedroom.jpg", "A bedroom"),
    image("main", "07-bedroom-dark.jpg", "A bedroom in dark green and black"),
    image("main", "08-bath-2.jpg", "A second marble bath"),
  ],
};
