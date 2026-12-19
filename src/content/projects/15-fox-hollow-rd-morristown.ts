import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15-fox-hollow-rd-morristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15-fox-hollow-rd-morristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15-fox-hollow-rd-morristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15-fox-hollow-rd-morristown",
  title: "15 Fox Hollow Rd, Morristown",
  description:
    "A brick Tudor in Morristown — a kitchen with a brick hearth, a beamed family room, a sunroom and a primary suite with a fireplace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-09-26",
      source: { system: "hdphotohub", siteId: 746493 },
    },
  ],

  address: "15 Fox Hollow Rd, Morristown, NJ",
  locality: "Morristown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kathleen Boyd",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big Tudor on a wooded lot, renovated inside: a white kitchen built around an old brick hearth, a sunroom with an exposed brick wall, a family room under beams, and bedrooms with their own fireplaces.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick Tudor among its trees"),
    image("main", "02-foyer.jpg", "The foyer"),
    image("main", "03-living-room.jpg", "The living room and fireplace"),
    image("main", "04-kitchen.jpg", "The kitchen and its brick hearth"),
    image("main", "05-range.jpg", "The range"),
    image("main", "06-sunroom.jpg", "The sunroom with its brick wall"),
    image("main", "07-dining.jpg", "The dining room"),
    image("main", "08-family-room.jpg", "The beamed family room"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom and fireplace"),
    image("main", "10-rear.jpg", "The garden front"),
  ],
};
