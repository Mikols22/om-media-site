import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-mill-creek-rd-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-mill-creek-rd-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-mill-creek-rd-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8-mill-creek-rd-holland",
  title: "8 Mill Creek Rd, Holland",
  description:
    "A stone-fronted colonial in Holland with a curving stair, a family room, and a finished lower level with a bar.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-11",
      source: { system: "hdphotohub", siteId: 2802673 },
    },
  ],

  address: "8 Mill Creek Rd, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Shot in winter, with the aerials doing the work of showing the lot and the quiet street. Inside, the curving stair is the house's one dramatic moment and is taken from above, and the rest is a well-kept family house — formal rooms, a kitchen that opens to the family room, and a lower level set up for entertaining.",
  ],

  images: [
    image("main", "01-front.jpg", "The house in the snow"),
    image("main", "02-porch.jpg", "The covered front porch"),
    image("main", "03-foyer.jpg", "The foyer and curving stair"),
    image("main", "04-stair-from-above.jpg", "The stair from above"),
    image("main", "05-living-room.jpg", "The living room and fireplace"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-kitchen.jpg", "The kitchen and island"),
    image("main", "08-family-room.jpg", "The family room"),
    image("main", "09-lower-level.jpg", "The finished lower level"),
    image("main", "10-primary-bath.jpg", "The primary bath"),
    image("main", "11-aerial.jpg", "The house and lot from the air"),
  ],
};
