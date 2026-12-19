import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-glen-eagles-dr-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-glen-eagles-dr-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-glen-eagles-dr-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-glen-eagles-dr-new-hope",
  title: "5 Glen Eagles Dr, New Hope",
  description:
    "A wooded property in New Hope with a resort back yard — a freeform pool and spa, a timber cabana, and a deck wrapped around the house.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-18",
      source: { system: "hdphotohub", siteId: 3091107 },
    },
  ],

  address: "5 Glen Eagles Dr, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Nick Esser",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The back of this house is the listing: a lagoon pool with a raised spa and waterfalls, a thatched bar, and a cabana with its own outdoor room, all cut into the woods. The aerials show the whole yard at once and the ground frames show what it is like to sit in it. Inside, the two-storey family room with its stone fireplace and the white kitchen are the rooms that carry the house.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house and its pool from the air"),
    image("main", "02-rear.jpg", "The back of the house over the pool"),
    image("main", "03-pool.jpg", "The pool, spa and cabana"),
    image("main", "04-cabana.jpg", "The timber cabana and its outdoor room"),
    image("main", "05-great-room.jpg", "The two-storey family room and stone fireplace"),
    image("main", "06-dining.jpg", "The breakfast room off the kitchen"),
    image("main", "07-kitchen.jpg", "The white kitchen and island"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom and fireplace"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-deck.jpg", "The deck and outdoor dining"),
    image("main", "11-drive.jpg", "The house at the end of its drive"),
  ],
};
