import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2730-creamery-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2730-creamery-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2730-creamery-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2730-creamery-rd-new-hope",
  title: "2730 Creamery Rd, New Hope",
  description:
    "A renovated stone house in New Hope — beamed rooms, exposed stone walls, a blue-grey kitchen and a deck over a stream, with farmland beyond.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-04-30",
      source: { system: "hdphotohub", siteId: 257859 },
    },
  ],

  address: "2730 Creamery Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An old stone house carefully renovated: original beams and stone walls alongside a new blue-grey kitchen with a big range, fireplaces on every level, and a deck looking down onto a stream in the woods.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house and its red door"),
    image("main", "02-approach.jpg", "The house from the drive"),
    image("main", "03-fields.jpg", "The fields beyond"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-living-room.jpg", "The living room and stone wall"),
    image("main", "06-dining.jpg", "The beamed dining room"),
    image("main", "07-sitting-room.jpg", "The sitting room"),
    image("main", "08-family-room.jpg", "The lower-level family room"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-deck.jpg", "The deck over the stream"),
  ],
};
