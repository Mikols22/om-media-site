import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2472-river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2472-river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2472-river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2472-river-rd-new-hope",
  title: "2472 River Rd, New Hope",
  description:
    "A yellow cottage on the canal in New Hope — timber-beamed rooms, a garden patio, and the towpath and the river at the door.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-02",
      source: { system: "hdphotohub", siteId: 2478388 },
    },
  ],

  address: "2472 River Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The setting is what you buy: the cottage sits on the Delaware Canal with the towpath outside and the river a few steps beyond. Inside, a timber-beamed great room and cosy bedrooms under the eaves keep the character of the place.",
  ],

  images: [
    image("main", "01-canal.jpg", "The yellow cottage across the canal"),
    image("main", "02-path.jpg", "The garden path to the door"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-great-room.jpg", "The great room under timber beams"),
    image("main", "05-living-room.jpg", "The living room and fireplace"),
    image("main", "06-bedroom.jpg", "A bedroom under the eaves"),
    image("main", "07-bath.jpg", "The bath"),
    image("main", "08-deck.jpg", "The deck"),
    image("main", "09-garden.jpg", "The garden and patio"),
    image("main", "10-river.jpg", "The Delaware nearby"),
  ],
};
