import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1345-gypsy-hill-rd-lower-gwynedd-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1345-gypsy-hill-rd-lower-gwynedd-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1345-gypsy-hill-rd-lower-gwynedd-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1345-gypsy-hill-rd-lower-gwynedd-township",
  title: "1345 Gypsy Hill Rd, Lower Gwynedd Township",
  description:
    "A French-inspired stone house in Lower Gwynedd — an arched entry, a carved-wood kitchen with a mosaic range wall, stone terraces and a sport court.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-08-31",
      source: { system: "hdphotohub", siteId: 359266 },
    },
  ],

  address: "1345 Gypsy Hill Rd, Lower Gwynedd Township, PA",
  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A large stone house with steep slate roofs and a circular drive. Inside: a kitchen in carved wood with a mosaic over the range, a family room full of light, generous bedrooms; outside, broad stone terraces and a court in the woods.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house across its lawn"),
    image("main", "02-aerial.jpg", "The roofs from above"),
    image("main", "03-entrance.jpg", "The arched entrance"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-range-mosaic.jpg", "The range and its mosaic"),
    image("main", "07-family-room.jpg", "The family room"),
    image("main", "08-terrace.jpg", "The terrace"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-sport-court.jpg", "The sport court"),
  ],
};
